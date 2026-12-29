StartupEvents.registry('item', event =>{

    event.create('kubejs:furnace_item')
    .texture('kubejs:item/minifurnace')
    .tooltip('A furnace, but well ... minified !')
    .displayName('Furnace Item')

    event.create('kubejs:heart_of_contentment')
    .texture('kubejs:item/heartofcontentment')
    .tooltip('the mytholocized Heart of Contentment, said to bring peace to the land')
    .displayName('Heart of Contentment')

    ///heart fragment
    event.create('kubejs:nethered_heart_fragment')
    .texture('kubejs:item/netheredheart')
    .displayName('Nethered Heart Fragment')

    event.create('kubejs:envious_heart_fragment')
    .texture('kubejs:item/enviousheart')
    .displayName('Envious Heart Fragment')

    event.create('kubejs:hopeful_heart_fragment')
    .texture('kubejs:item/hopefulheart')
    .displayName('Hopeful Heart Fragment')

    event.create('kubejs:sacrificial_heart_fragment')
    .texture('kubejs:item/sacrificialheart')
    .displayName('Sacrificial Heart Fragment')


    // Tools, Weapons and Armor Sets
    // Bronze Tools
    event.create("bronze_pickaxe", "pickaxe")
    .texture('kubejs:item/bronze_pickaxe')
    .displayName('Bronze Pickaxe')
    
    event.create("bronze_axe", "axe")
    .texture('kubejs:item/bronze_axe')
    .displayName('Bronze Axe')
    
    event.create("bronze_shovel", "shovel")
    .texture('kubejs:item/bronze_shovel')
    .displayName('Bronze Shovel')

    event.create("bronze_sword", "sword")
    .texture('kubejs:item/bronze_sword')
    .displayName('Bronze Sword')
    
    event.create("bronze_helmet", "helmet").material('kubejs:bronze').maxDamage('150')
    
    event.create("bronze_chestplate", "chestplate").material('kubejs:bronze').maxDamage('200')

    event.create("bronze_leggings", "leggings").material('kubejs:bronze').maxDamage('180')

    event.create("bronze_boots", "boots").material('kubejs:bronze').maxDamage('120')

    event.create("bronze_ingot")
    .texture('kubejs:item/bronze_ingot')
    .displayName('Bronze Ingot')
    

    //Steel Tools
    event.create("steel_pickaxe", "pickaxe")
    .texture('kubejs:item/steel_pickaxe')
    .displayName('Steel Pickaxe')

    event.create("steel_axe", "axe")
    .texture('kubejs:item/steel_axe')
    .displayName('Steel Axe')
    
    event.create("steel_shovel", "shovel")
    .texture('kubejs:item/steel_shovel')
    .displayName('Steel Shovel')
    
    event.create("steel_sword", "sword")
    .texture('kubejs:item/steel_sword')
    .displayName('Steel Sword')

    event.create("steel_ingot")
    .texture('kubejs:item/steel_ingot')
    .displayName('Steel Ingot')

    event.create("steel_helmet", "helmet").material('kubejs:steel').maxDamage('410')

    event.create("steel_chestplate", "chestplate").material('kubejs:steel').maxDamage('480')

    event.create("steel_leggings", "leggings").material('kubejs:steel').maxDamage('450')

    event.create("steel_boots", "boots").material('kubejs:steel').maxDamage('400')
    
    //Titanium Tools
    event.create("titanium_pickaxe", "pickaxe")
    .texture('kubejs:item/titanium_pickaxe')
    .displayName('Titanium Pickaxe')

    event.create("titanium_axe", "axe")
    .texture('kubejs:item/titanium_axe')
    .displayName('Titanium Axe')
    
    event.create("titanium_shovel", "shovel")
    .texture('kubejs:item/titanium_shovel')
    .displayName('Titanium Shovel')
    
    event.create("titanium_sword", "sword")
    .texture('kubejs:item/titanium_sword')
    .displayName('Titanium Sword')

    event.create("titanium_helmet", "helmet").material('kubejs:titanium').maxDamage('460')

    event.create("titanium_chestplate", "chestplate").material('kubejs:titanium').maxDamage('530')

    event.create("titanium_leggings", "leggings").material('kubejs:titanium').maxDamage('500')

    event.create("titanium_boots", "boots").material('kubejs:titanium').maxDamage('450')

    event.create("titanium_ingot")
    .texture('kubejs:item/titanium_ingot')
    .displayName('Titanium Ingot')

})

