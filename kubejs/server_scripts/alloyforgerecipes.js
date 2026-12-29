ServerEvents.recipes(event =>{
///Bronze ingot 
    event.custom(
      {
  "type": "alloy_smelter:smelting",
  "ingredients": [
    {
      "ingredient": { "item": "minecraft:copper_ingot" },
      "count": 4
    },
    {
      "ingredient": { "item": "minecraft:iron_ingot" },
      "count": 4
    },
  ],
  "result": {
    "id": "kubejs:bronze_ingot",
    "count": 1
  },
  "smeltingTime": 200,
  "fuelPerTick": 1,
  "requiredTier": 1
}
    )


///Steel Ingot
    event.custom(
      {
  "type": "alloy_smelter:smelting",
  "ingredients": [
    {
      "ingredient": { "item": "kubejs:bronze_ingot" },
      "count": 2
    },
    {
      "ingredient": { "item": "minecraft:copper_ingot" },
      "count": 6
    },
    {
      "ingredient": { "item": "minecraft:iron_ingot" },
      "count":10
    }
  ],
  "result": {
    "id": "kubejs:steel_ingot",
    "count": 2
  },
  "smeltingTime": 250,
  "fuelPerTick": 1,
  "requiredTier": 1
}
    )

///Titanium Recipe
      event.custom(
      {
  "type": "alloy_smelter:smelting",
  "ingredients": [
    {
      "ingredient": { "item": "kubejs:steel_ingot" },
      "count": 3
    },
    {
      "ingredient": { "item": "minecraft:gold_nugget" },
      "count": 18
    },
    {
      "ingredient": { "item": "minecraft:iron_ingot" },
      "count":10
    }
  ],
  "result": {
    "id": "kubejs:titanium_ingot",
    "count": 1
  },
  "smeltingTime": 350,
  "fuelPerTick": 1,
  "requiredTier": 2
}
    )

///Netherite Ingot
      event.custom(
      {
  "type": "alloy_smelter:smelting",
  "ingredients": [
    {
      "ingredient": { "item": "rubinated_nether:molten_ruby" },
      "count": 3
    },
    {
      "ingredient": { "item": "minecraft:netherite_scrap" },
      "count": 4
    },
    {
      "ingredient": { "item": "minecraft:raw_gold" },
      "count":6
    },
    {
      "ingredient": { "item": "minecraft:lava_bucket" },
      "count":1
    },
    {
      "ingredient": { "item": "kubejs:titanium_ingot" },
      "count":4
    }
  ],
  "result": {
    "id": "minecraft:netherite_ingot",
    "count": 1
  },
  "smeltingTime": 400,
  "fuelPerTick": 1,
  "requiredTier": 2
}
    )

///Enderite Ingot
          event.custom(
      {
  "type": "alloy_smelter:smelting",
  "ingredients": [
    {
      "ingredient": { "item": "minecraft:netherite_ingot" },
      "count": 3
    },
    {
      "ingredient": { "item": "enderitemod:enderite_scrap" },
      "count": 4
    },
    {
      "ingredient": { "item": "minecraft:dragon_breath" },
      "count": 1
    }
  ],
  "result": {
    "id": "enderitemod:enderite_ingot",
    "count": 1
  },
  "smeltingTime": 700,
  "fuelPerTick": 1,
  "requiredTier": 3
}
)



///Iron Ingot
          event.custom(
      {
  "type": "alloy_smelter:smelting",
  "ingredients": [
    {
      "ingredient": { "item": "minecraft:raw_iron" },
      "count": 1
    }
  ],
  "result": {
    "id": "minecraft:iron_ingot",
    "count": 1
  },
  "smeltingTime": 100,
  "fuelPerTick": 1,
  "requiredTier": 1
}
)

///Copper Ingot
          event.custom(
      {
  "type": "alloy_smelter:smelting",
  "ingredients": [
    {
      "ingredient": { "item": "minecraft:raw_copper" },
      "count": 1
    }
  ],
  "result": {
    "id": "minecraft:copper_ingot",
    "count": 1
  },
  "smeltingTime": 100,
  "fuelPerTick": 1,
  "requiredTier": 1
}
)

///Gold Ingot
          event.custom(
      {
  "type": "alloy_smelter:smelting",
  "ingredients": [
    {
      "ingredient": { "item": "minecraft:raw_gold" },
      "count": 1
    }
  ],
  "result": {
    "id": "minecraft:gold_ingot",
    "count": 1
  },
  "smeltingTime": 100,
  "fuelPerTick": 1,
  "requiredTier": 1
}
)

})


