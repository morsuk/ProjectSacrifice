onEvent('recipes', event => {
    function alloy_thermal3(output, material1, material2, material3) {event.recipes.thermal.smelter('thermal:' + output + '_ingot', ['thermal:' + material1 + '_ingot', 'thermal:' + material2 + '_ingot' ,'thermal:' + material3 + '_ingot'])}
    function alloy3(output, material1, material2, material3) {event.recipes.thermal.smelter(output, [material1,material2,material3])}
    function alloy_thermal(output, material1, material2) {event.recipes.thermal.smelter('thermal:' + output + '_ingot', ['thermal:' + material1 + '_ingot', 'thermal:' + material2 + '_ingot'])}
    function alloy(output, material1, material2) {event.recipes.thermal.smelter(output, [material1,material2])}

    //sapphire
    event.recipes.thermal.press('thermal:sapphire',['thermal:sapphire_dust','tconstruct:gem_cast'])

    //energy condensers
    event.recipes.thermal.bottler('projecte:condenser_mk1', [Fluid.of('tconstruct:molten_hepatizon'), 'projecte:alchemical_chest'])
    event.recipes.thermal.bottler('projecte:condenser_mk2', [Fluid.of('tconstruct:molten_lumium'), 'projecte:condenser_mk1'])

    //sky stone dust
    alloy3('ae2:sky_dust', 'angelblockrenewed:angel_block', 'minecraft:blackstone', 'ae2:ender_dust')

    //thermal alloys    
    alloy('3x thermal:invar_ingot', '2x minecraft:iron_ingot', 'thermal:nickel_ingot')          
    alloy('4x thermal:bronze_ingot', '3x minecraft:copper_ingot', '#forge:ingots/tin')          
    alloy('2x thermal:electrum_ingot','thermal:steel_ingot','thermal:bronze_ingot')
    alloy('4x thermal:ruby_dust', 'thermal:bronze_ingot', 'tconstruct:amethyst_bronze_ingot',)    
    alloy('2x thermal:constantan_ingot','tconstruct:amethyst_bronze_ingot', 'thermal:invar_ingot') 
    alloy('thermal:rose_gold_ingot','thermal:electrum_ingot','thermal:ruby_dust')               
    alloy('thermal:lumium_ingot','thermal:ruby_dust', 'thermal:constantan_ingot')
    alloy('2x thermal:signalum_ingot','thermal:rose_gold_ingot','thermal:lumium_ingot')                                             

    //allthemodium dusts
    event.recipes.thermal.pulverizer('allthemodium:allthemodium_dust','allthemodium:allthemodium_ingot')
    event.recipes.thermal.pulverizer('allthemodium:vibranium_dust','allthemodium:vibranium_ingot')


    //enderium
    event.recipes.thermal.chiller('thermal:enderium_ingot', [Fluid.of('tinkers_reforged:molten_lapis'),'thermal:signalum_ingot'])
    
    //end portal frame
    alloy3('minecraft:end_portal_frame', 'minecraft:end_stone', '3x thermal:enderium_block', '5x draconicevolution:wyvern_core')

    //empty can
    event.recipes.thermal.pulverizer('4x ftbic:empty_can','draconicevolution:chaotic_chestpiece')

    //creative power source
    event.recipes.thermal.smelter('draconicevolution:creative_op_capacitor', ['draconicevolution:reactor_core',Item.of('tconstruct:creative_slot', '{slot:"abilities"}'),'draconicevolution:infused_obsidian'])
    
    //creative crafting grid
    event.recipes.thermal.press('refinedstorageaddons:creative_wireless_crafting_grid',[Item.of('tconstruct:creative_slot', '{slot:"abilities"}'),'refinedstorageaddons:wireless_crafting_grid'])
})  
