LootJS.lootTables(event => {
    event.getLootTable("betterdeserttemples:chests/pharaoh_hidden").firstPool().addEntry("minecraft:written_book[custom_data={1:desert}]")
    event.getLootTable("betterdeserttemples:chests/pharaoh_hidden").firstPool().addEntry("kubejs:hopeful_heart_fragment")

    event.getLootTable("betteroceanmonuments:chests/upper_side_chamber").firstPool().addEntry("minecraft:written_book[custom_data={2:ocean}]")
    event.getLootTable("betteroceanmonuments:chests/upper_side_chamber").firstPool().addEntry("kubejs:envious_heart_shard")

    event.getLootTable("hellish_trials:chests/nether_trial/nether_trial_normal").firstPool().addEntry("minecraft:written_book[custom_data={3:nethertrial}]")
    event.getLootTable("hellish_trials:chests/nether_trial/nether_trial_normal").firstPool().addEntry("kubejs:nethered_heart_fragment")

    event.getLootTable("minecraft:chests/woodland_mansion").firstPool().addEntry("minecraft:written_book[custom_data={4:mansion}]")
    event.getLootTable("minecraft:chests/woodland_mansion").firstPool().addEntry("kubejs:envious_heart_shard")

})