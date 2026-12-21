onEvent('server.load', e => {

    e.server.runCommandSilent("/reload");
    e.server.runCommandSilent("/gamerule keepInventory true")
    e.server.runCommandSilent("/gamerule doDaylightCycle false")
    e.server.runCommandSilent("/time set day")
    e.server.runCommandSilent("/gamerule doWeatherCycle false")

})

onEvent('player.logged_in', event => {

  const recipe_id_index = [

    'kubejs/prismarine_agglomeratio',
    'kubejs/copper_coil',
    'kubejs/kepu_ingot',
    'kubejs/blaze_egg',
    'kubejs/allthemodiumcrystal',
    'kubejs/vibraniumcrystal',
    'kubejs/unobtainiumcrystal',
    'kubejs/antimattercrystal'
  ];

  for (let i = 0; i < recipe_id_index.length; i++)
  {
    event.server.runCommandSilent('/recipe give ' + event.player.displayName.getString() + " " + recipe_id_index[i])
  }

    if (!event.player.stages.has('starting_items')) {
      event.player.stages.add('starting_items')
      event.player.give('ftbquests:book')  
    }
  })

