import Character from "../character-class";
import { IBuffBase, ICharacterInfo } from "@/types/interface";
import {
  ActionOn,
  AttackType,
  BuffTarget,
  BuffType,
  ElementType,
  Rarity,
  SecondElementType,
  WeaponType,
} from "@/types/enum";
import { Constellation_E_3, Constellation_Q_5, S_80_CRITALHUNT_38P, PolestarField } from "../buffs";
import { Weapon, Element, Icons, EnKaId, BaseData, action } from "@/utils/decorator";

@EnKaId(10000136, "米提亚")
@Weapon(WeaponType.Magic)
@Element(ElementType.Electro, SecondElementType.Start)
@BaseData(Rarity.Five, [11634, 263, 792], 60, [12460, 322, 848])
@Icons("UI_AvatarIcon_Mitya")
export class MityaData extends Character implements ICharacterInfo {
  constructor() {
    super();
  }
  talentNames = ["链式反应", "律定·变量侦测", "解析·递变之理"];
  normalAttack = [
    action("一段伤害", AttackType.Normal, ElementType.Electro, {
      atk: [
        0.588, 0.6321, 0.6762, 0.735, 0.7791, 0.8232, 0.882, 0.9408, 0.9996, 1.0584, 1.1172, 1.176, 1.2495, 1.323,
        1.3965,
      ],
    }),
    action("二段伤害", AttackType.Normal, ElementType.Electro, {
      atk: [
        0.483, 0.5192, 0.5555, 0.6038, 0.64, 0.6762, 0.7245, 0.7728, 0.8211, 0.8694, 0.9177, 0.966, 1.0264, 1.0868,
        1.1471,
      ],
    }),
    action("三段伤害", AttackType.Normal, ElementType.Electro, {
      atk: [
        0.6902, 0.742, 0.7938, 0.8628, 0.9145, 0.9663, 1.0353, 1.1044, 1.1734, 1.2424, 1.3114, 1.3804, 1.4667, 1.553,
        1.6393,
      ],
    }),
    action("重击", AttackType.Strong, ElementType.Electro, {
      atk: [
        1.3688, 1.4715, 1.5741, 1.711, 1.8137, 1.9163, 2.0532, 2.1901, 2.327, 2.4638, 2.6007, 2.7376, 2.9087, 3.0798,
        3.2509,
      ],
    }),
    action("下坠期间伤害", AttackType.FallPeriod, ElementType.Electro, {
      atk: [
        0.5683, 0.6145, 0.6608, 0.7269, 0.7731, 0.826, 0.8987, 0.9714, 1.0441, 1.1234, 1.2027, 1.282, 1.3612, 1.4405,
        1.5198,
      ],
    }),
    action("低空坠地冲击伤害", AttackType.Falling, ElementType.Electro, {
      atk: [
        1.136335, 1.228828, 1.32132, 1.453452, 1.545944, 1.65165, 1.796995, 1.94234, 2.087686, 2.246244, 2.404802,
        2.563361, 2.721919, 2.880478, 3.039036,
      ],
    }),
    action("高空坠地冲击伤害", AttackType.Falling, ElementType.Electro, {
      atk: [
        1.419344, 1.534872, 1.6504, 1.81544, 1.930968, 2.063, 2.244544, 2.426088, 2.607632, 2.80568, 3.003728, 3.201776,
        3.399824, 3.597872, 3.79592,
      ],
    }),
    action("递变聚爆伤害", AttackType.Strong, ElementType.Electro, {
      atk: [1.68, 1.806, 1.932, 2.1, 2.226, 2.352, 2.52, 2.688, 2.856, 3.024, 3.192, 3.36, 3.57, 3.78, 3.99],
    }),
    action("递变聚爆星超导伤害", AttackType.Start, ElementType.StellarConductElectro, {
      em: [2.24, 2.408, 2.576, 2.8, 2.968, 3.136, 3.36, 3.584, 3.808, 4.032, 4.256, 4.48, 4.76, 5.04, 5.32],
    }),
  ];
  elementSkill = [
    action("短按技能伤害", AttackType.Skill, ElementType.Electro, {
      atk: [
        0.9072, 0.9752, 1.0433, 1.134, 1.202, 1.2701, 1.3608, 1.4515, 1.5422, 1.633, 1.7237, 1.8144, 1.9278, 2.0412,
        2.1546,
      ],
    }),
    action("长按技能伤害", AttackType.Skill, ElementType.Electro, {
      atk: [
        1.296, 1.3932, 1.4904, 1.62, 1.7172, 1.8144, 1.944, 2.0736, 2.2032, 2.3328, 2.4624, 2.592, 2.754, 2.916, 3.078,
      ],
    }),
    action("稳态炉心伤害", AttackType.Skill, ElementType.Electro, {
      atk: [0.72, 0.774, 0.828, 0.9, 0.954, 1.008, 1.08, 1.152, 1.224, 1.296, 1.368, 1.44, 1.53, 1.62, 1.71],
    }, 'Mitya'),
    action("稳态炉心消耗递变信标伤害", AttackType.Start, ElementType.StellarConductElectro, {
      em: [0.8, 0.86, 0.92, 1, 1.06, 1.12, 1.2, 1.28, 1.36, 1.44, 1.52, 1.6, 1.7, 1.8, 1.9],
    }, 'Mitya'),
    action("稳态炉心引爆伤害·单个信标", AttackType.Start, ElementType.StellarConductElectro, {
      em: [0.92, 0.989, 1.058, 1.15, 1.219, 1.288, 1.38, 1.472, 1.564, 1.656, 1.748, 1.84, 1.955, 2.07, 2.185],
    }, 'Mitya'),
  ];
  burstSkill = [
    action("技能伤害", AttackType.Burst, ElementType.Electro, {
      atk: [
        3.336, 3.5862, 3.8364, 4.17, 4.4202, 4.6704, 5.004, 5.3376, 5.6712, 6.0048, 6.3384, 6.672, 7.089, 7.506, 7.923,
      ],
      em: [
        6.672, 7.1724, 7.6728, 8.34, 8.8404, 9.3408, 10.008, 10.6752, 11.3424, 12.0096, 12.6768, 13.344, 14.178, 15.012,
        15.846,
      ],
    }),
  ];
  otherSkill = [
    action("4名·衰变相生的同位素伤害", AttackType.Start, ElementType.StellarConductElectro, {
      em: [3],
    }),
  ];
  buffs: IBuffBase[] = [
    ...S_80_CRITALHUNT_38P,
    {
      label: "初始元素精通+100",
      describe: "米提亚自带100点元素精通。",
      effect: [
        {
          type: BuffType.MysteryFixed,
          getValue: () => 100,
        },
      ],
      enable: true,
      target: BuffTarget.Self,
    },
    {
      label: "基准承压测验",
      describe: `每携带一枚递变信标，都会使队伍中附近的所有角色的元素精通提升30点`,
      effect: [
        {
          type: BuffType.MysteryFixed,
          getValue: (_, s) => {
            return 30 * s;
          },
        },
      ],
      enable: true,
      shareable: true,
      target: BuffTarget.All,
      stackable: true,
      stack: 4,
      limit: 5,
    },
    {
      label: "超限易爆试剂",
      describe: `创造递变信标后的15秒内，米提亚的暴击率提升5%，该效果至多叠加4层`,
      effect: [
        {
          type: BuffType.Critcal,
          getValue: (_, s) => {
            return 5 * s;
          },
        },
      ],
      enable: true,
      stackable: true,
      stack: 4,
      limit: 4,
    },
    {
      label: "星耀祝礼·极密协议",
      describe:
        "基于米提亚的元素精通，提升队伍中附近的所有角色造成的星超导反应的基础伤害：每点元素精通都将提升0.028%星超导反应的基础伤害，至多通过这种方式提升14%基础伤害。",
      effect: [
        {
          type: BuffType.StellarConductBasePercent,
          getValue: (data) => Math.min(14, (data.elementalMystery + data.elementalMystery_NT) * 0.028),
          actionOn: ActionOn.External,
        },
      ],
      shareable: true,
      enable: true,
    },
    PolestarField,
    {
      label: "1命·缺位寻踪的观察者",
      describe: `侦测炉心存在期间，队伍中自己的当前场上角色的暴击伤害提升40%。`,
      effect: [{ type: BuffType.CritcalHurt, getValue: () => 40 }],
      enable: true,
      shareable: true,
      target: BuffTarget.All,
      condition: ({ constellation }) => constellation >= 1,
    },
    {
      label: "2命·惰性之外的沉寂物",
      describe: `侦测炉心存在期间，处于极星辉域内的所有敌人冰元素抗性与雷元素抗性降低20%。</br>此外，若创造的侦测炉心为：
·稳态：队伍中附近的所有角色的元素精通提升123点；
·过载：队伍中自己的当前场上角色的元素精通提升234点`,
      effect: [
        { type: BuffType.EnemyCryoResistance, getValue: () => -20 },
        { type: BuffType.EnemyElectroResistance, getValue: () => -20 },
        { type: BuffType.MysteryFixed, getValue: (_, s) => (s === 0 ? 123 : 234) },
      ],
      stack: 1,
      limit: 1,
      stackable: true,
      stackText: "过载",
      enable: true,
      shareable: true,
      target: BuffTarget.All,
      stackType: "switch",
      condition: ({ constellation }) => constellation >= 2,
    },
    Constellation_E_3,
    Constellation_Q_5,
    {
      label: "6命·元素阶跃的理之门",
      describe: `稳态侦测炉心造成原本115%的伤害；</br>
队伍中附近的所有角色造成的星超导反应伤害擢升20%。`,
      effect: [
        {
          type: BuffType.StellarConductPromote,
          getValue: () => 20,
        },
        {
          type: BuffType.SkillRate,
          getValue: (_, s) => 15 * s,
          special: "Mitya",
        },
        {
          type: BuffType.StellarConductRate,
          getValue: (_, s) => 15 * s,
          special: "Mitya",
        },
      ],
      stack: 1,
      limit: 1,
      stackable: true,
      stackText: "稳态",
      enable: true,
      shareable: true,
      target: BuffTarget.All,
      stackType: "switch",
      condition: ({ constellation }) => constellation >= 6,
    },
  ];
}

/** ![米提亚](https://enka.network/ui/UI_AvatarIcon_Mitya.png) */
export const Mitya = new MityaData();
