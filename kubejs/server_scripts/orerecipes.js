ServerEvents.recipes(event =>{


    event.blasting('minecraft:gold_ingot', 'minecraft:raw_gold',).xp(1)
    event.blasting('minecraft:brick', 'minecraft:clay_ball',).xp(1)
    event.blasting('minecraft:copper_ingot', 'minecraft:raw_copper',).xp(1)
    event.blasting('minecraft:iron_ingot', 'minecraft:raw_iron',).xp(1)
    event.blasting('minecraft:glass', 'minecraft:sand',).xp(1)

event.shapeless(
  Item.of('minecraft:gold_ingot', 9), // arg 1: output
  [
    'minecraft:gold_block',
    
  ]
)

event.shapeless(
  Item.of('minecraft:gold_ingot', 9), // arg 1: output
  [
    'minecraft:gold_block',
    
  ]
)

event.shapeless(
  Item.of('minecraft:iron_nugget', 3), // arg 1: output
  [
    'minecraft:raw_iron',
    
  ]
)

event.shapeless(
  Item.of('minecraft:iron_nugget', 1), // arg 1: output
  [
    'minecraft:flint',
    
  ]
)
})


