StartupEvents.registry("armor_material", (event) => {
    event
        .create('titanium')
        .defense({
            helmet: 3,
            chestplate: 6,
            leggings: 4,
            boots: 3,
        })
    .enchantmentValue(30)
    .equipSound('minecraft:item.armor.equip_diamond')
    .repairIngredient(()=> Ingredient.of('kubejs:titanium_ingot'))
    .toughness(1)
})