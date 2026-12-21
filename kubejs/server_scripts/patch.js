onEvent('recipes', event => {

    event.remove({input : 'minecraft:ancient_debris', output : 'minecraft:netherite_scrap'})
    event.remove({id : 'tconstruct:smeltery/melting/metal/molten_debris/ore'})
    event.remove({id : 'tconstruct:smeltery/melting/metal/molten_debris/scrap'})
    event.remove({id : 'bloodmagic:arc/dustsfrom_ore_netherite_scrap'})
    event.remove({id : 'bloodmagic:arc/dustsfrom_ingot_netherite_scrap'})
    event.remove({id : 'bloodmagic:arc/dustsfrom_ore_netherite_scrap'})

    event.recipes.thermal.bottler('minecraft:ancient_debris', [Fluid.of('tconstruct:molten_obsidian'), 'tconstruct:hepatizon_block'])

    event.custom({
        "type": "bloodmagic:arc",
        "input": {
          "item": "bloodmagic:basemonstersoul"
        },
        "inputsize": 1,
        "tool": {
          "item": "bloodmagic:sanguinereverter"
        },
        "output": {
          "item": "bloodmagic:defaultcrystal"
        },
        "consumeingredient": false,
        "mainoutputchance": 0.0
      })




})