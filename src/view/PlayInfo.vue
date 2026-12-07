<template>
  <textarea ref="valueInputRef" name="playinfo" id="playinfo" v-model="value"></textarea>
  <br />
  <button @click="executeAllActions">清空粘贴复制</button>
  <div>{{ fmt }}</div>
  <div v-if="actionSuccess" class="action-success">操作已完成</div>
  <br />
  <textarea ref="value2InputRef" name="playinfo2" id="playinfo2" v-model="value2"></textarea>
  <br />
  <button @click="pasteFmt2">粘贴</button>
  <div>{{ fmt2 }}</div>
  <button @click="copyFmt2(0)">复制A</button>
  <button @click="copyFmt2(1)">复制B</button>
  <button @click="copyFmt2(2)">复制C</button>
  <br />
  <select v-model="mode">
    <option value="+">+</option>
    <option value="/">/</option>
  </select>
  <select v-model="mode2">
    <option value="0">100/100</option>
    <option value="1">100/1</option>
  </select>
  <div v-if="message" class="action-error">{{ message }}</div>
</template>

<script setup>
import { ref, computed } from "vue";
const value = ref("");
const value2 = ref("");
const mode = ref("+");
const mode2 = ref("0");

const valueInputRef = ref(null);
const value2InputRef = ref(null);

const copySuccess = ref(false);
const pasteSuccess = ref(false);
const actionSuccess = ref(false);
const message = ref("");

const fmt = computed(() => {
  try {
    // 1. 基本输入验证
    if (!value.value || typeof value.value !== "string") {
      return [];
    }

    // 2. 清理和规范化输入字符串
    const cleanedInput = value.value
      .replaceAll("\n", "") // 移除所有换行符
      .replaceAll(" ", "") // 移除所有空格
      .replaceAll('"', ""); // 移除所有双引号

    // 3. 按逗号分割字符串并处理每个元素
    return cleanedInput.split(",").map((item) => {
      // 跳过空元素
      if (!item.trim()) {
        return 0;
      }

      // 移除百分号并转换为数值
      // 使用正则表达式移除所有中文字符
      const numValue = Number(item.replace(/%|[\u4e00-\u9fa5]/g, ""));

      // 处理无效数字情况
      if (isNaN(numValue)) {
        return 0;
      }

      // 转换为小数并保留6位小数精度
      return Number((numValue / 100).toFixed(6));
    });
  } catch (error) {
    console.error("格式化输入时出错:", error);
    return [];
  }
});
const fmt2 = computed(() => {
  const a = [];
  const b = [];
  const c = [];
  try {
    // 1. 基本输入验证
    if (!value2.value || typeof value2.value !== "string") {
      return [];
    }

    // 2. 清理和规范化输入字符串
    const cleanedInput = value2.value
      .replaceAll("\n", "") // 移除所有换行符
      .replaceAll(" ", "") // 移除所有空格
      .replaceAll('"', ""); // 移除所有双引号

    // 3. 按逗号分割字符串并处理每个元素

    cleanedInput.split(",").forEach((item) => {
      // 跳过空元素
      if (!item.trim()) {
        return 0;
      }
      a.push(
        Number(
          // 使用正则表达式移除所有中文字符
          (item.split(mode.value)[0].replace(/%|[\u4e00-\u9fa5]/g, "") / 100).toFixed(6)
        )
      );
      b.push(
        Number(
          // 使用正则表达式移除所有中文字符
          (item.split(mode.value)[1].replace(/%|[\u4e00-\u9fa5]/g, "") / (mode2.value === "1" ? 1 : 100)).toFixed(6)
        )
      );
      if (item.split(mode.value).length > 2) {
        c.push(
          Number(
            // 使用正则表达式移除所有中文字符
            (item.split(mode.value)[2].replace(/%|[\u4e00-\u9fa5]/g, "") / (mode2.value === "1" ? 1 : 100)).toFixed(6)
          )
        );
      }
    });
    return [a, b, c];
  } catch (error) {
    console.error("格式化输入时出错:", error);
    return [];
  }
});

// 状态提示闪烁
const flash = (flag, duration = 2000) => {
  flag.value = true;
  setTimeout(() => {
    flag.value = false;
  }, duration);
};

const showMessage = (text, duration = 4000) => {
  message.value = text;
  setTimeout(() => {
    message.value = "";
  }, duration);
};

// 读取剪贴板：仅 https / localhost 等安全上下文下可用，不可用时返回 null
const readClipboard = async () => {
  if (!navigator.clipboard || typeof navigator.clipboard.readText !== "function") {
    return null;
  }
  try {
    return await navigator.clipboard.readText();
  } catch (err) {
    console.error("粘贴失败:", err);
    return null;
  }
};

// 传统复制方案（无需剪贴板 API）
const legacyCopy = (text) => {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-999999px";
  textArea.style.top = "-999999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (err) {
    console.error("降级复制方法也失败了:", err);
  }
  document.body.removeChild(textArea);
  return ok;
};

// 写入剪贴板：优先 Clipboard API，失败后降级
const writeClipboard = async (text) => {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error("复制失败:", err);
    }
  }
  return legacyCopy(text);
};

const copyFmt = async () => {
  const ok = await writeClipboard(JSON.stringify(fmt.value));
  if (ok) {
    flash(copySuccess);
  }
  return ok;
};

const copyFmt2 = async (index) => {
  const ok = await writeClipboard(JSON.stringify(fmt2.value[index]));
  if (ok) {
    flash(copySuccess);
  }
  return ok;
};

const pasteFmt = async () => {
  const text = await readClipboard();
  if (text === null) {
    // 浏览器未开放剪贴板读取权限，聚焦输入框让用户手动粘贴
    valueInputRef.value?.focus();
    showMessage("当前环境无法读取剪贴板（需 https 或 localhost），已聚焦输入框，请按 Ctrl+V 粘贴");
    return false;
  }
  value.value = text;
  flash(pasteSuccess);
  return true;
};

const pasteFmt2 = async () => {
  const text = await readClipboard();
  if (text === null) {
    value2InputRef.value?.focus();
    showMessage("当前环境无法读取剪贴板（需 https 或 localhost），已聚焦输入框，请按 Ctrl+V 粘贴");
    return false;
  }
  value2.value = text;
  flash(pasteSuccess);
  return true;
};

// 一键执行粘贴、复制（粘贴会覆盖原有内容，无需先清空）
const executeAllActions = async () => {
  message.value = "";
  const pasted = await pasteFmt();
  if (!pasted) {
    return;
  }
  const copied = await copyFmt();
  if (!copied) {
    showMessage("复制失败，请手动复制上方内容");
    return;
  }
  flash(actionSuccess);
};
// https://lunaris.moe/characters
</script>
<style scoped>
.copy-success,
.paste-success,
.action-success {
  margin-top: 10px;
  padding: 5px 10px;
  border: 1px solid;
  border-radius: 4px;
  font-size: 12px;
}

.copy-success {
  background-color: #f0f9ff;
  color: #1890ff;
  border-color: #91d5ff;
}

.paste-success {
  background-color: #f6ffed;
  color: #52c41a;
  border-color: #b7eb8f;
}

.action-success {
  background-color: #fff7e6;
  color: #fa8c16;
  border-color: #ffd591;
}

.action-error {
  margin-top: 10px;
  padding: 5px 10px;
  border: 1px solid #ffccc7;
  border-radius: 4px;
  font-size: 12px;
  background-color: #fff2f0;
  color: #ff4d4f;
}
</style>
