
/** @type {typeof import("dev.latvian.mods.kubejs.item.MutableToolTier").$MutableToolTier } */
let $MutableToolTier  = Java.loadClass("dev.latvian.mods.kubejs.item.MutableToolTier")

ItemEvents.modification(event => {

////======================================================Steel Tools
    for (let tool of ["kubejs:steel_pickaxe", "kubejs:steel_axe", "kubejs:steel_shovel", "kubejs:steel_sword"]){
        event.modify(tool, item => {
            item.tier = tier => {
                tier.uses = 500;
                tier.attackDamageBonus = 2;
                tier.speed = 3.2;
                tier.enchantmentValue = 30;
                tier.incorrectBlocksForDropsTag = "minecraft:incorrect_for_netherite_tool";
            };
        });
    }
////=======================================================
////=======================================================Bronze Tools
for (let tool of ["kubejs:bronze_pickaxe", "kubejs:bronze_axe", "kubejs:bronze_shovel", "kubejs:bronze_sword"]){
        event.modify(tool, item => {
            item.tier = tier => {
                tier.uses = 350;
                tier.attackDamageBonus = 1.5;
                tier.speed = 2.2;
                tier.enchantmentValue = 30;
                tier.incorrectBlocksForDropsTag = "minecraft:incorrect_for_diamond_tool";
            };
        });
    }
////=========================================================
////==========================================================Titanium Tools
for (let tool of ["kubejs:titanium_pickaxe", "kubejs:titanium_axe", "kubejs:titanium_shovel", "kubejs:titanium_sword"]){
        event.modify(tool, item => {
            item.tier = tier => {
                tier.uses = 1200;
                tier.attackDamageBonus = 2.5;
                tier.speed = 4.2;
                tier.enchantmentValue = 30;
            };
        });
    }
////===========================================================
})