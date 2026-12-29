StartupEvents.registry("armor_material", (event) => {
    event
        .create('bronze')
        .defense({
            helmet: 2,
            chestplate: 3,
            leggings: 3,
            boots: 2,
        })
    .enchantmentValue(30)
    .equipSound('minecraft:item.armor.equip_iron')
    .repairIngredient(()=> Ingredient.of('kubejs:bronze_ingot'))
    .toughness(1)
})