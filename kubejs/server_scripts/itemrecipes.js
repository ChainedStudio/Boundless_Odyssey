ServerEvents.recipes(event => {
    event.shaped(
  Item.of('kubejs:heart_of_contentment', 1), // arg 1: output
  [
    'ACB',
    'DED', // arg 2: the shape (array of strings)
    'BCA'
  ],
  {
    A: 'kubejs:nethered_heart_fragment',
    B: 'kubejs:hopeful_heart_fragment',  //arg 3: the mapping object
    C: 'kubejs:envious_heart_fragment',
    D: 'kubejs:sacrificial_heart_fragment',
    E: 'minecraft:dirt'
  }
)

event.shaped(
  Item.of('minecraft:blast_furnace', 1), // arg 1: output
  [
    'AAA',
    'ACA', // arg 2: the shape (array of strings)
    'BBB'
  ],
  {
  A: 'minecraft:iron_ingot',
  B: 'minecraft:cobblestone',
  C: 'kubejs:furnace_item'
  }
)

event.shaped(
  Item.of('minecraft:smoker', 1), // arg 1: output
  [
    'AAA',
    'BCB', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
  A: 'minecraft:cobblestone',
  B: 'minecraft:oak_planks',
  C: 'kubejs:furnace_item' 
  }
)

event.shaped(
  Item.of('kubejs:furnace_item', 1), // arg 1: output
  [
    'AAA',
    'A A', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
  A: 'minecraft:cobblestone'
  }
)

event.shaped(
  Item.of('minecraft:iron_ingot', 1), // arg 1: output
  [
    'AAA',
    'AAA', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
  A: 'minecraft:iron_nugget'
  }
)
event.shapeless(
  Item.of('minecraft:iron_ingot', 9), // arg 1: output
  [
    'minecraft:iron_block'
  ]
)

event.shapeless(
  Item.of('minecraft:copper_ingot', 9), // arg 1: output
  [
    'minecraft:copper_block'
  ]
)
event.shaped(
  Item.of('minecraft:farmland'), // arg 1: output
  [
    ' AA',
    ' AA',
    '   ' // arg 2: the shape (array of strings)
    
  ],
  {
  A: 'minecraft:dirt'
  },
event.shaped(
  Item.of('minecraft:gold_ingot', 1), // arg 1: output
  [
    'AAA',
    'AAA', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
  A: 'minecraft:gold_nugget'
  }

),
event.shapeless(
  Item.of('minecraft:iron_nugget', 1), // arg 1: output
  [
    'minecraft:flint'
  ]
),
)
event.shapeless(
  Item.of('kubejs:heart_of_contentment', 1), // arg 1: output
  [
    'kubejs:nethered_heart_fragment',
    'kubejs:sacrificial_heart_fragment',
    'kubejs:envious_heart_fragment',
    'kubejs:hopeful_heart_fragment'
  ]
)

// Weapon, Tool and Armor recipes
//Bronze
  event.shaped(
  Item.of('kubejs:bronze_pickaxe', 1), // arg 1: output
  [
    'AAA',
    ' B ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:bronze_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:bronze_axe', 1), // arg 1: output
  [
    'AA ',
    'AB ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:bronze_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:bronze_shovel', 1), // arg 1: output
  [
    ' A ',
    ' B ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:bronze_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
)
  event.shaped(
  Item.of('kubejs:bronze_sword', 1), // arg 1: output
  [
    ' A ',
    ' A ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:bronze_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),  event.shaped(
  Item.of('kubejs:bronze_helmet', 1), // arg 1: output
  [
    'AAA',
    'A A', // arg 2: the shape (array of strings)
    '   '
  ],
  {
    A: 'kubejs:bronze_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:bronze_chestplate', 1), // arg 1: output
  [
    'A A',
    'AAA', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
    A: 'kubejs:bronze_ingot' //arg 3: the mapping object
  }
),  event.shaped(
  Item.of('kubejs:bronze_leggings', 1), // arg 1: output
  [
    'AAA',
    'A A', // arg 2: the shape (array of strings)
    'A A'
  ],
  {
    A: 'kubejs:bronze_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:bronze_boots', 1), // arg 1: output
  [
    'A A',
    'A A', // arg 2: the shape (array of strings)
    '   '
  ],
  {
    A: 'kubejs:bronze_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:bronze_boots', 1), // arg 1: output
  [
    '   ',
    'A A', // arg 2: the shape (array of strings)
    'A A'
  ],
  {
    A: 'kubejs:bronze_ingot' //arg 3: the mapping object
  }
)

//Steel 
  event.shaped(
  Item.of('kubejs:steel_pickaxe', 1), // arg 1: output
  [
    'AAA',
    ' B ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:steel_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:steel_axe', 1), // arg 1: output
  [
    'AA ',
    'AB ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:steel_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:steel_shovel', 1), // arg 1: output
  [
    ' A ',
    ' B ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:steel_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
)
  event.shaped(
  Item.of('kubejs:steel_sword', 1), // arg 1: output
  [
    ' A ',
    ' A ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:steel_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:steel_helmet', 1), // arg 1: output
  [
    'AAA',
    'A A', // arg 2: the shape (array of strings)
    '   '
  ],
  {
    A: 'kubejs:steel_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:steel_chestplate', 1), // arg 1: output
  [
    'A A',
    'AAA', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
    A: 'kubejs:steel_ingot' //arg 3: the mapping object
  }
),  event.shaped(
  Item.of('kubejs:steel_leggings', 1), // arg 1: output
  [
    'AAA',
    'A A', // arg 2: the shape (array of strings)
    'A A'
  ],
  {
    A: 'kubejs:steel_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:steel_boots', 1), // arg 1: output
  [
    'A A',
    'A A', // arg 2: the shape (array of strings)
    '   '
  ],
  {
    A: 'kubejs:steel_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:steel_boots', 1), // arg 1: output
  [
    '   ',
    'A A', // arg 2: the shape (array of strings)
    'A A'
  ],
  {
    A: 'kubejs:steel_ingot' //arg 3: the mapping object
  }
)

//Titanium
  event.shaped(
  Item.of('kubejs:titanium_pickaxe', 1), // arg 1: output
  [
    'AAA',
    ' B ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:titanium_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:titanium_axe', 1), // arg 1: output
  [
    'AA ',
    'AB ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:titanium_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:titanium_shovel', 1), // arg 1: output
  [
    ' A ',
    ' B ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:titanium_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
)
  event.shaped(
  Item.of('kubejs:titanium_sword', 1), // arg 1: output
  [
    ' A ',
    ' A ', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:titanium_ingot',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:titanium_helmet', 1), // arg 1: output
  [
    'AAA',
    'A A', // arg 2: the shape (array of strings)
    '   '
  ],
  {
    A: 'kubejs:titanium_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:titanium_chestplate', 1), // arg 1: output
  [
    'A A',
    'AAA', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
    A: 'kubejs:titanium_ingot' //arg 3: the mapping object
  }
),  event.shaped(
  Item.of('kubejs:titanium_leggings', 1), // arg 1: output
  [
    'AAA',
    'A A', // arg 2: the shape (array of strings)
    'A A'
  ],
  {
    A: 'kubejs:titanium_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:titanium_boots', 1), // arg 1: output
  [
    'A A',
    'A A', // arg 2: the shape (array of strings)
    '   '
  ],
  {
    A: 'kubejs:titanium_ingot' //arg 3: the mapping object
  }
),
  event.shaped(
  Item.of('kubejs:titanium_boots', 1), // arg 1: output
  [
    '   ',
    'A A', // arg 2: the shape (array of strings)
    'A A'
  ],
  {
    A: 'kubejs:titanium_ingot' //arg 3: the mapping object
  }
)
})