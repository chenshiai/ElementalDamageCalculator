import { highlight, createWeapon } from "@/utils/calculate/create-data-methods";
import { AppendProp, BuffTarget, BuffType, Rarity, WeaponType } from "@/types/enum";
import { getEnkaUI } from "@/utils/decorator";

/** 秘星典谕 */
export const Catalyst_Chernaya = createWeapon(
  {
    name: "秘星典谕",
    enkaId: 14525,
    weaponType: WeaponType.Magic,
    icon: getEnkaUI("UI_EquipIcon_Catalyst_Chernaya_Awaken"),
    baseAtk: 542,
    rarity: Rarity.Five,
    appendPropId: AppendProp.CRITICAL_HURT,
    statValue: 88.2,
  },
  (affix = 1) => {
    let a = [24, 30, 36, 42, 48][affix - 1] + "%";
    let b = [48, 60, 72, 84, 96][affix - 1];
    let c = [24, 30, 36, 42, 48][affix - 1];
    let d = [12, 15, 18, 21, 24][affix - 1] + "%";
    return {
      title: "辰星的流迹",
      text: highlight`暴击伤害提升${a}。施放元素战技时，装备者获得「晶质调合」效果：元素精通提升${b}点，持续20秒；持续期间，队伍中附近的角色触发元素反应时，装备者还会获得一层「炬中法度」，使元素精通进一步提升${c}点，该效果至多叠加3层，持续至「晶质调合」效果结束或再次施放元素战技。</br>
辉映·星超导：每层「炬中法度」还会使装备者造成的星超导反应伤害的暴击伤害提升${d}。
装备者处于队伍后台时，依然能触发上述效果。`,
    };
  },
  (affix = 1) => {
    let a = [24, 30, 36, 42, 48][affix - 1];
    let b = [48, 60, 72, 84, 96][affix - 1];
    let c = [24, 30, 36, 42, 48][affix - 1];
    let d = [12, 15, 18, 21, 24][affix - 1];
    return [
      {
        label: "暴击伤害提升",
        describe: `暴击伤害提升${a}%`,
        effect: [{ type: BuffType.CritcalHurt, getValue: () => a }],
        enable: true,
      },
      {
        label: "晶质调合",
        describe: `元素精通提升${b}点，队伍中附近的角色触发元素反应时，装备者还会获得一层「炬中法度」，使元素精通进一步提升${c}点`,
        effect: [{ type: BuffType.MysteryFixed, getValue: (_, s) => b + s * c }],
        enable: true,
        stackable: true,
        limit: 3,
        stack: 3,
        stackText: "炬中法度",
      },
      {
        label: "晶质调合·辉映·星超导",
        describe: `每层「炬中法度」还会使装备者造成的星超导反应伤害的暴击伤害提升${d}%。`,
        effect: [{ type: BuffType.StellarConductCritcalHurt, getValue: (_, s) => s * d }],
        enable: true,
        stackable: true,
        limit: 3,
        stack: 3,
        stackText: "炬中法度",
      },
    ];
  }
);
