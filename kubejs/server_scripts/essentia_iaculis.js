onEvent('item.right_click', event => {
    if (String(event.item.id) === "kubejs:invincibility_talisman") {
        const name = event.player.displayName.getString();
        event.player.addItemCooldown("kubejs:invincibility_talisman", 800);
        event.server.runCommandSilent(`/effect give ${name} ob_core:invulnerability 25 2 false`);
        event.server.runCommandSilent(`/effect give ${name} ob_core:massacre 10 3 true`);
        event.server.runCommandSilent(`/execute as ${name} at @s run playsound projecte:charge player @a ~ ~ ~`);
    }
});

const IACULIS_ESSENCE_DATA = new Map();

function iaculis_essence(key, value) {
    const essenceId = `mysticalagriculture:${value}_essence`;
    if (!IACULIS_ESSENCE_DATA.has(key)) {
        IACULIS_ESSENCE_DATA.set(key, []);
    }
    const list = IACULIS_ESSENCE_DATA.get(key);
    if (!list.includes(essenceId)) {
        list.push(essenceId);
        console.info(`ProjectSacrifice: added ${essenceId} to source ${key}`);
    }
}

iaculis_essence("thermal:lumium_block", "lumium");
iaculis_essence("minecraft:grass_block", "nature");
iaculis_essence("minecraft:grass_block", "earth");
iaculis_essence("minecraft:dirt", "dirt");
iaculis_essence("minecraft:dirt", "earth");
iaculis_essence("minecraft:redstone_block", "redstone");
iaculis_essence("minecraft:glowstone", "glowstone");
iaculis_essence("minecraft:prismarine_bricks", "prismarine");
iaculis_essence("minecraft:amethyst_block", "amethyst");
iaculis_essence("minecraft:prismarine", "prismarine");
iaculis_essence("minecraft:emerald_block", "emerald");
iaculis_essence("minecraft:gold_block", "gold");
iaculis_essence("minecraft:iron_block", "iron");
iaculis_essence("bloodmagic:accelerationrune", "tin");
iaculis_essence("bloodmagic:chargingrune", "silver");
iaculis_essence("bloodmagic:selfsacrificerune", "nickel");
iaculis_essence("minecraft:coal_block", "coal");
iaculis_essence("minecraft:stone", "stone");
iaculis_essence("#minecraft:saplings", "wood");
iaculis_essence("minecraft:fire", "fire");
iaculis_essence("minecraft:blue_ice", "ice");
iaculis_essence("thermal:charcoal_block", "graphite");
iaculis_essence("minecraft:deepslate", "deepslate");
iaculis_essence("minecraft:basalt", "basalt");
iaculis_essence("angelblockrenewed:angel_block", "ghast");
iaculis_essence("minecraft:obsidian", "obsidian");
iaculis_essence("minecraft:crying_obsidian", "water");
iaculis_essence("minecraft:crying_obsidian", "obsidian");
iaculis_essence("minecraft:netherrack", "nether");
iaculis_essence("create:limestone", "limestone");
iaculis_essence("minecraft:copper_block", "copper");
iaculis_essence("minecraft:netherite_block", "netherite");
iaculis_essence("ae2:sky_stone_block", "sky_stone");
iaculis_essence("create:zinc_block", "zinc");
iaculis_essence("minecraft:lapis_block", "lapis_lazuli");
iaculis_essence("minecraft:quartz_block", "nether_quartz");
iaculis_essence("minecraft:oak_sapling", "wood");
iaculis_essence("minecraft:oak_log", "wood");
iaculis_essence("minecraft:stripped_oak_log", "wood");
iaculis_essence("minecraft:ice", "ice");
iaculis_essence("minecraft:end_stone", "end");
iaculis_essence("minecraft:slime_block", "slime");
iaculis_essence("projecte:transmutation_table", "air");
iaculis_essence("minecraft:campfire", "fire");

onEvent('block.right_click', event => {
    const held_item = event.player.getMainHandItem();
    if (held_item.id !== "kubejs:essentia_iaculis") return;

    let essence_ids = IACULIS_ESSENCE_DATA.get(String(event.block.id));

    if (!essence_ids) {
        if (event.block.hasTag("minecraft:saplings")) {
            essence_ids = ["mysticalagriculture:wood_essence"];
        } else {
            return;
        }
    }

    const fortune = held_item.getEnchantments().getOrDefault('minecraft:fortune', 0);
    const essence_count = Math.pow(2, fortune);

    event.player.swingArm(Hand.MAIN_HAND);
    for (const essence_id of essence_ids) {
        event.block.popItemFromFace(Item.of(essence_id, essence_count), event.facing);
    }
});

const MOB_ESSENCE_MAP = {
    'minecraft:cow': 'cow',
    'minecraft:sheep': 'sheep',
    'minecraft:chicken': 'chicken',
    'minecraft:pig': 'pig',
    'minecraft:squid': 'squid',
    'minecraft:cod': 'fish',
    'minecraft:rabbit': 'rabbit',
    'minecraft:skeleton': 'skeleton',
    'minecraft:slime': 'slime',
    'minecraft:enderman': 'enderman',
    'minecraft:spider': 'spider',
    'minecraft:creeper': 'creeper',
    'minecraft:zombie': 'zombie',
    'minecraft:ghast': 'ghast',
    'minecraft:turtle': 'turtle',
    'minecraft:blaze': 'blaze',
    'minecraft:wither': 'nether_star'
};

onEvent('entity.death', event => {
    const player = event.source ? event.source.getPlayer() : null;
    if (!player) return;

    const held_item = player.getMainHandItem();
    if (held_item.id !== 'kubejs:essentia_iaculis') return;

    const targetPos = new BlockPos(event.entity.getX(), event.entity.getY(), event.entity.getZ());
    const levelBlock = event.getLevel().getBlock(targetPos);

    const essence = MOB_ESSENCE_MAP[event.entity.getType().toLowerCase()];
    if (essence) {
        const looting = held_item.getEnchantments().getOrDefault('minecraft:looting', 0);
        const extra = looting === 3 ? 4 : looting;
        levelBlock.popItem(Item.of(`mysticalagriculture:${essence}_essence`, 1 + extra));
    }

    if (Math.random() > 0.7) levelBlock.popItem('mysticalagriculture:experience_essence');
    if (Math.random() > 0.9) levelBlock.popItem('mysticalagriculture:experience_essence');
});

onEvent('recipes', event => {
    const essence_prefix = (id) => `mysticalagriculture:${id}_essence`;

    function remove_recipe(outputCondition, inputCondition) {
        event.remove({ output: outputCondition, input: inputCondition });
    }

    function inputSwap(conditionInput, conditionOutput, currentItem, replacementItem) {
        event.replaceInput({ input: conditionInput, output: conditionOutput }, currentItem, replacementItem);
    }

    function essenceShapeless3(output, input1, input2, input3) {
        event.shapeless(`3x ${essence_prefix(output)}`, [
            essence_prefix(input1),
            essence_prefix(input2),
            essence_prefix(input3)
        ]);
    }

    function merge(essence_1, essence_2, output_essence) {
        const id_token = `projects/${essence_1}_and_${essence_2}_to_${output_essence}`;
        event.custom({
            type: "biomancy:bio_brewing",
            ingredient_quantities: [{ ingredient: { item: essence_prefix(essence_1) }, count: 1 }],
            reactant: { item: essence_prefix(essence_2) },
            result: { item: essence_prefix(output_essence), count: 2 },
            time: 20
        }).id(id_token);

        event.custom({
            type: "biomancy:bio_brewing",
            ingredient_quantities: [{ ingredient: { item: essence_prefix(essence_2) }, count: 1 }],
            reactant: { item: essence_prefix(essence_1) },
            result: { item: essence_prefix(output_essence), count: 2 },
            time: 20
        }).id(id_token + "2");
    }

    remove_recipe("refinedstorage:quartz_enriched_iron", "minecraft:iron_ingot");
    inputSwap("refinedstorage:quartz_enriched_iron", "refinedstorage:machine_casing", "#balm:stones", "thermal:machine_frame");

    merge('iron', 'obsidian', 'refined_obsidian');
    merge('iron', 'nether_quartz', 'quartz_enriched_iron');
    merge('nature', 'steel', 'steeleaf');
    merge('compressed_iron', 'creeper', 'steel');
    merge('iron', 'pig', 'pig_iron');
    merge('nether_quartz', 'sky_stone', 'certus_quartz');
    merge('certus_quartz', 'amethyst', 'fluix');
    merge('iron', 'sky_stone', 'starmetal');
    merge('glowstone', 'refined_obsidian', 'refined_glowstone');
    merge('bronze', 'amethyst', 'amethyst_bronze');
    merge('amethyst', 'stone', 'rock_crystal');
    merge('steel', 'slime', 'slimesteel');
    merge('refined_glowstone', 'fire', 'fiery_ingot');
    merge('nether_quartz', 'fire', 'silicon');
    merge('slime', 'fire', 'rubber');
    merge('cobalt', 'netherite', 'manyullyn');
    merge('chrome', 'titanium', 'mithril');
    merge('tungsten', 'steel', 'titanium');
    merge('osmium', 'rock_crystal', 'diamond');
    merge('fiery_ingot', 'ice', 'tungsten');
    merge('copper', 'tin', 'bronze');
    merge('bronze', 'constantan', 'tinkers_bronze');
    merge('zinc', 'copper', 'brass');
    merge('coal', 'fire', 'graphite');
    merge('dye', 'nature', 'coral');
    merge('blaze', 'ice', 'blizz');
    merge('iron', 'wood', 'ironwood');
    merge('skeleton', 'coal', 'wither_skeleton');
    merge('cobalt', 'slime', 'queens_slime');
    merge('pig_iron', 'zinc', 'chrome');
    merge('gold', 'silver', 'electrum');
    merge('titanium', 'mithril', 'osmium');
    merge('iron', 'menril', 'manasteel');
    merge('manasteel', 'lapis_lazuli', 'elementium');
    merge('diamond', 'water', 'aquamarine');
    merge('graphite', 'coal', 'hop_graphite');
    merge('iron', 'slime', 'knightmetal');
    merge('nature', 'lapis_lazuli', 'menril');
    merge('blaze', 'marble', 'blitz');
    merge('blaze', 'basalt', 'basalz');
    merge('copper', 'nickel', 'constantan');
    merge('iron', 'nickel', 'invar');
    merge('uranium', 'air', 'lead');
    merge('lumium', 'slime', 'uranium');
    merge('redstone', 'stone', 'saltpeter');
    merge('steel', 'uranium', 'energized_steel');
    merge('lumium', 'enderman', 'enderium');
    merge('lumium', 'redstone', 'signalum');
    merge('electrum', 'refined_glowstone', 'lumium');
    merge('netherite', 'manasteel', 'cobalt');
    merge('limestone', 'nether_quartz', 'marble');
    merge('copper', 'gold', 'rose_gold');
    merge('osmium', 'mithril', 'platinum');
    merge('iridium', 'terrasteel', 'dye');
    merge('brass', 'deepslate', 'aluminum');
    merge('rabbit', 'earth', 'turtle');
    merge('honey', 'apatite', 'coral');
    merge('saltpeter', 'dirt', 'sulfur');
    merge('amethyst_bronze', 'fluix', 'cyanite');
    merge('ghast', 'aluminum', 'yellorium');

    essenceShapeless3('terrasteel', 'experience', 'emerald', 'yellorium');
    event.shapeless(`3x ${essence_prefix('limestone')}`, [essence_prefix('squid'), essence_prefix('zombie'), essence_prefix('sheep')]);
    essenceShapeless3('apatite', 'fluorite', 'prismarine', 'nether');
    essenceShapeless3('mystical_flower', 'sulfur', 'cyanite', 'dragon_egg');
    essenceShapeless3('dragon_egg', 'end', 'nether_star', 'chicken');
    event.shapeless('3x mysticalagriculture:ruby_essence', ['mysticalagriculture:diamond_essence', 'mysticalagriculture:redstone_essence', 'mysticalagriculture:signalum_essence']);
    event.shapeless('mysticalagriculture:compressed_iron_essence', '9x mysticalagriculture:iron_essence');
    event.shapeless('2x mysticalagriculture:awakened_draconium_essence', ['mysticalagriculture:hepatizon_essence', 'mysticalagriculture:draconium_essence', 'mysticalagriculture:sapphire_essence']);
    event.shapeless('3x mysticalagriculture:hepatizon_essence', ['mysticalagriculture:cobalt_essence', 'mysticalagriculture:nether_quartz_essence', 'mysticalagriculture:copper_essence']);
    event.shapeless('4x mysticalagriculture:iridium_essence', [essence_prefix('slimesteel'), essence_prefix('titanium'), essence_prefix('platinum'), essence_prefix('zinc')]);
});