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
import { Weapon, Element, Icons, EnKaId, BaseData, action } from "@/utils/decorator";
import { A_80_ATK_24P, Constellation_E_5, Constellation_A_3 } from "../buffs";

@EnKaId(10000137, "瓦列里")
@Weapon(WeaponType.Sword)
@Element(ElementType.Electro)
@BaseData(Rarity.Four, [10005, 255, 703], 60, [10697, 320, 752])
@Icons("UI_AvatarIcon_Valeriy")
export class ValeriyData extends Character implements ICharacterInfo {
  constructor() {
    super();
  }
  talentNames = ["近卫战法·盾剑攻斥", "攻势防御·堡垒骤进", "火力焦点·雷霰急袭"];
  normalAttack = [
    action("一段伤害", AttackType.Normal, ElementType.Physical, {
      atk: [
        0.3248, 0.3513, 0.3777, 0.4155, 0.4419, 0.4721, 0.5137, 0.5552, 0.5968, 0.6421, 0.6874, 0.7328, 0.7781, 0.8234,
        0.8688,
      ],
    }),
    action("二段伤害", AttackType.Normal, ElementType.Physical, {
      atk: [
        0.82632, 0.88266, 0.939, 1.01412, 1.07046, 1.13619, 1.2207, 1.30521, 1.38972, 1.47423, 1.55874, 1.64325,
        1.72776, 1.81227, 1.89678,
      ],
    }),
    action("三段伤害", AttackType.Normal, ElementType.Physical, {
      atk: [
        0.4542, 0.4911, 0.5281, 0.5809, 0.6179, 0.6601, 0.7182, 0.7763, 0.8344, 0.8978, 0.9612, 1.0245, 1.0879, 1.1513,
        1.2147,
      ],
    }),
    action("重击伤害", AttackType.Strong, ElementType.Physical, {
      atk: [
        1.0028, 1.0844, 1.166, 1.2826, 1.3642, 1.4575, 1.5858, 1.714, 1.8423, 1.9822, 2.1221, 2.262, 2.402, 2.5419,
        2.6818,
      ],
    }),
    action(
      "臼炮直射·抵近轰击伤害",
      AttackType.Strong,
      ElementType.Electro,
      {
        atk: [
          2.292, 2.4639, 2.6358, 2.865, 3.0369, 3.2088, 3.438, 3.6672, 3.8964, 4.1256, 4.3548, 4.584, 4.8705, 5.157,
          5.4435,
        ],
      },
      "Valeriy"
    ),
    action("下坠期间伤害", AttackType.FallPeriod, ElementType.Physical, {
      atk: [
        0.6393, 0.6914, 0.7434, 0.8177, 0.8698, 0.9293, 1.011, 1.0928, 1.1746, 1.2638, 1.353, 1.4422, 1.5314, 1.6206,
        1.7098,
      ],
    }),
    action("低空坠地冲击伤害", AttackType.Falling, ElementType.Physical, {
      atk: [
        1.2784, 1.3824, 1.4865, 1.6351, 1.7392, 1.8581, 2.0216, 2.1851, 2.3486, 2.527, 2.7054, 2.8838, 3.0622, 3.2405,
        3.4189,
      ],
    }),
    action("高空坠地冲击伤害", AttackType.Falling, ElementType.Physical, {
      atk: [
        1.5968, 1.7267, 1.8567, 2.0424, 2.1723, 2.3209, 2.5251, 2.7293, 2.9336, 3.1564, 3.3792, 3.602, 3.8248, 4.0476,
        4.2704,
      ],
    }),
  ];
  elementSkill = [
    action("技能伤害", AttackType.Skill, ElementType.Electro, {
      atk: [1.66, 1.7845, 1.909, 2.075, 2.1995, 2.324, 2.49, 2.656, 2.822, 2.988, 3.154, 3.32, 3.5275, 3.735, 3.9425],
    }),
    action("护盾吸收量", AttackType.Shield, ElementType.None, {
      atk: [
        2.089, 2.2456, 2.4023, 2.6112, 2.7679, 2.9245, 3.1334, 3.3423, 3.5512, 3.7601, 3.969, 4.1779, 4.439, 4.7002,
        4.9613,
      ],
      fixed: [1310, 1441, 1583, 1735, 1899, 2074, 2259, 2456, 2663, 2881, 3111, 3351, 3602, 3864, 4137],
    }),
    action("2命·护盾吸收量", AttackType.Shield, ElementType.None, {
      atk: [
        2.089, 2.2456, 2.4023, 2.6112, 2.7679, 2.9245, 3.1334, 3.3423, 3.5512, 3.7601, 3.969, 4.1779, 4.439, 4.7002,
        4.9613,
      ].map((v) => v + 1.6),
      fixed: [1310, 1441, 1583, 1735, 1899, 2074, 2259, 2456, 2663, 2881, 3111, 3351, 3602, 3864, 4137],
    }),
  ];
  burstSkill = [
    action("技能伤害", AttackType.Burst, ElementType.Electro, {
      atk: [
        1.3512, 1.4525, 1.5539, 1.689, 1.7903, 1.8917, 2.0268, 2.1619, 2.297, 2.4322, 2.5673, 2.7024, 2.8713, 3.0402,
        3.2091,
      ],
    }),
    action(
      "雷霰重弹伤害",
      AttackType.Burst,
      ElementType.Electro,
      {
        atk: [
          0.3152, 0.3388, 0.3625, 0.394, 0.4176, 0.4413, 0.4728, 0.5043, 0.5358, 0.5674, 0.5989, 0.6304, 0.6698, 0.7092,
          0.7486,
        ],
      },
      "Valeriy"
    ),
  ];
  otherSkill = [];
  buffs: IBuffBase[] = [
    ...A_80_ATK_24P,
    {
      label: "攻斥指令",
      describe: "雷元素伤害、星超导反应伤害增加",
      effect: [
        {
          type: BuffType.ElectroFixed,
          getValue: (d) =>
            (d.baseATK + d.extraATK + d.extraATK_NT) *
            [
              0.2432, 0.2614, 0.2797, 0.304, 0.3222, 0.3405, 0.3648, 0.3891, 0.4134, 0.4378, 0.4621, 0.4864, 0.5168,
              0.5472, 0.5776,
            ][d.normalLevel + d.normalLevelAdd - 1],
        },
        {
          type: BuffType.StellarConductFixed,
          getValue: (d) =>
            (d.baseATK + d.extraATK + d.extraATK_NT) *
            [
              0.7296, 0.7843, 0.839, 0.912, 0.9667, 1.0214, 1.0944, 1.1674, 1.2403, 1.3133, 1.3862, 1.4592, 1.5504,
              1.6416, 1.7328,
            ][d.normalLevel + d.normalLevelAdd - 1],
        },
      ],
      enable: true,
      shareable: true,
      target: BuffTarget.All,
    },
    {
      label: "向防线缺口突击·辉映·星超导",
      describe: "每点消耗的冲击势能都会使攻斥指令的伤害加成效果提升，提升值相当于瓦列里攻击力的0.9%",
      effect: [
        {
          type: BuffType.ElectroFixed,
          getValue: (d, s) => (d.baseATK + d.extraATK + d.extraATK_NT) * s * 0.009,
        },
        {
          type: BuffType.StellarConductFixed,
          getValue: (d, s) => (d.baseATK + d.extraATK + d.extraATK_NT) * s * 0.009,
        },
      ],
      enable: true,
      shareable: true,
      target: BuffTarget.All,
      stackable: true,
      stack: 80,
      limit: 110,
      stackText: "冲击势能",
    },
    {
      label: "向防线缺口突击",
      describe: "每点消耗的冲击势能都会使攻斥指令的伤害加成效果提升，提升值相当于瓦列里攻击力的0.3%",
      effect: [
        {
          type: BuffType.ElectroFixed,
          getValue: (d, s) => (d.baseATK + d.extraATK + d.extraATK_NT) * s * 0.003,
        },
        {
          type: BuffType.StellarConductFixed,
          getValue: (d, s) => (d.baseATK + d.extraATK + d.extraATK_NT) * s * 0.003,
        },
      ],
      enable: false,
      shareable: true,
      target: BuffTarget.All,
      stackable: true,
      stack: 80,
      limit: 110,
      stackText: "冲击势能",
    },
    {
      label: "2命·伴随冲阵的队型",
      describe: "施放元素战技攻势防御·堡垒骤进后的18秒内，队伍中附近的所有角色的元素精通提升100点。",
      effect: [{ type: BuffType.MysteryFixed, getValue: () => 100 }],
      enable: true,
      condition: ({ constellation }) => constellation >= 2,
    },
    Constellation_A_3,
    Constellation_E_5,
    {
      label: "6命·穿透敌阵的威能",
      describe:
        "特殊重击臼炮直射·抵近轰击与元素爆发火力焦点·雷霰急袭中的雷霰重弹获得强化：造成的伤害提升100%。并且在命中敌人后的7秒内，使其受到的雷元素伤害的暴击率提升10%；若受到的雷元素伤害为星超导反应伤害，则该伤害的暴击伤害也会提升40%。",
      effect: [
        { type: BuffType.ElectroCritcal, getValue: () => 10 },
        { type: BuffType.StellarConductCritcalHurt, getValue: () => 40 },
        { type: BuffType.GlobalPrcent, getValue: () => 100, special: "Valeriy" },
      ],
      enable: true,
      condition: ({ constellation }) => constellation >= 6,
      target: BuffTarget.Self,
    },
    {
      label: "6命·穿透敌阵的威能",
      describe:
        "敌人受到的雷元素伤害的暴击率提升10%；若受到的雷元素伤害为星超导反应伤害，则该伤害的暴击伤害也会提升40%。",
      effect: [
        { type: BuffType.ElectroCritcal, getValue: () => 10 },
        { type: BuffType.StellarConductCritcalHurt, getValue: () => 40 },
      ],
      enable: true,
      condition: ({ constellation }) => constellation >= 6,
      target: BuffTarget.Other,
      shareable: true,
    },
  ];
}

/** ![瓦列里](https://enka.network/ui/UI_AvatarIcon_Valeriy.png) */
export const Valeriy = new ValeriyData();
