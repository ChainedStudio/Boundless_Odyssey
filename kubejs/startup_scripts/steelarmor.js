StartupEvents.registry("armor_material", (event) => {
    event
        .create('steel')
        .defense({
            helmet: 2,
            chestplate: 5,
            leggings: 4,
            boots: 3,
        })
    .enchantmentValue(30)
    .equipSound('minecraft:item.armor.equip_diamond')
    .repairIngredient(()=> Ingredient.of('kubejs:steel_ingot'))
    .toughness(1)
} )