
onEvent('rei.information', event => {
    event.add('tconstruct:pig_iron_ingot', 'Crafting', ['Puch a pig with iron ingot to enslave to craft ~ some non english speaking idiot at 3am'])

    let split_block = [];
    
    event.add('end_stone', 'Crafting', ['Shift-right-click on cobblestone with glowstone dust to craft.'])

    function iaculis_essence(block_id, output_item)
    {
      event.add("mysticalagriculture:" + output_item + "_essence", 'Crafting', ["Use Essentia Iaculis on " + block_id + " to extract."])  
    }

    event.add('mysticalagriculture:dirt_essence', 'Crafting', ['Shift-right-click on blank rune with Sacrificial Knife to obtain'])
    event.add('mysticalagriculture:stone_essence', 'Crafting', ['Shift-right-click on blank rune with Sacrificial Knife to obtain'])

    iaculis_essence("Slime Block", "slime")
    iaculis_essence("Grass Block", "nature")
    iaculis_essence("Dirt", "dirt")
    iaculis_essence('Redstone Block','redstone')
    iaculis_essence('Glowstone Block', 'glowstone')
    iaculis_essence("Prismarine or Prismarine Bricks",'prismarine')
    iaculis_essence("Amethyst Block",'amethyst')
    iaculis_essence('Emerald Block', 'emerald')
    iaculis_essence('Gold Block', 'gold')
    iaculis_essence('Iron Block','iron')
    iaculis_essence('Acceleration Rune','tin')
    iaculis_essence('Charging Rune','silver')
    iaculis_essence('Self Sacrifice Rune','nickel')
    iaculis_essence('Coal Block','coal')
    iaculis_essence('Stone','stone')
    iaculis_essence('Fire or Campfire','fire')
    iaculis_essence('Ice or Blue Ice','ice')
    iaculis_essence('Charcoal Block','graphite')
    iaculis_essence('Deepslate','deepslate')
    iaculis_essence('Basalt','basalt')
    iaculis_essence('Angel Block','ghast')
    iaculis_essence('Obsidian or Crying Obsidian', 'obsidian')
    iaculis_essence('Crying Obsidian', 'water')
    iaculis_essence('Netherrack', 'nether')
    iaculis_essence('Limestone', 'limestone')
    iaculis_essence('Copper Block', 'copper')
    iaculis_essence('Netherite Block', 'netherite')
    iaculis_essence('Sky Stone Block', 'sky_stone')
    iaculis_essence('Dirt', 'earth')
    iaculis_essence('Grass Block', 'earth')
    iaculis_essence('Lumium Block', 'lumium')
    iaculis_essence('Zinc Block', 'zinc')
    iaculis_essence('Netherite Block', 'netherite')
    iaculis_essence('Lapis Block', 'lapis_lazuli')
    iaculis_essence('Quartz Block', 'nether_quartz')
    iaculis_essence('Oak Log or Oak Sapling', 'wood')
    iaculis_essence('End Stone', 'end')
    iaculis_essence('Transmutation table', 'air')


    function iaculis_kill(block_id, output_item)
    {
      event.add("mysticalagriculture:" + block_id + "_essence", 'Crafting', ["Kill a " + output_item + " using essentia iaculis to obtain"])  
    }
    iaculis_kill('cow', 'Cow')
    iaculis_kill('sheep', 'Sheep')
    iaculis_kill('chicken', 'Chicken')
    iaculis_kill('pig', 'Pig')
    iaculis_kill('squid', 'Squid')
    iaculis_kill('cod', 'Fish')
    iaculis_kill('rabbit','Rabbit')
    iaculis_kill('skeleton','Skeleton')
    iaculis_kill('slime','Slime')
    iaculis_kill('enderman', 'Enderman')
    iaculis_kill('spider', 'Spider')
    iaculis_kill('creeper', 'Creeper')
    iaculis_kill('zombie', 'Zombie')
    iaculis_kill('ghast', 'Ghast')
    iaculis_kill('turtle', 'Turtle')
    iaculis_kill('blaze', 'Blaze')
    iaculis_essence('nether_star', 'Wither')
  })
 
  