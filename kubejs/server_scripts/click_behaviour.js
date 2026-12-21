onEvent('block.right_click', event => {


  function right_click_with(held_item, clicked_block, result_block)
  {
    if (String(event.player.getMainHandItem().id) === held_item && event.player.isCrouching()) {
      
      if (event.block.id === clicked_block)
      {
        event.player.swingArm(Hand.MAIN_HAND);
        event.server.runCommandSilent
        (
          "/setblock " 
          + event.block.getX().toString() + " " 
          + event.block.getY().toString() + " " 
          + event.block.getZ().toString() + " " 
          + result_block
          )



        event.server.runCommandSilent("/clear " + event.player.displayName.getString() + " " + held_item + " 1")
      }
    }
  }


  right_click_with('kubejs:apparatus_armamentis','bloodmagic:dislocationrune','bloodmagic:alchemicalreactionchamber')
  right_click_with('minecraft:glowstone_dust', 'minecraft:cobblestone', 'minecraft:end_stone')
})





// sacrificial dagger behaviour
onEvent('block.right_click', e => {
  if (e.player.getMainHandItem().id === "bloodmagic:sacrificialdagger")
  {
    if (e.player.isCrouching())
    {
      let randomint = Math.random();
      if (e.block.id === 'bloodmagic:blankrune') {if (randomint > 0.5) {e.block.popItemFromFace('mysticalagriculture:dirt_essence', 'up'); e.player.swingArm(Hand.MAIN_HAND);}}
      if (e.block.id === 'bloodmagic:blankrune') {if (randomint < 0.5) {e.block.popItemFromFace('mysticalagriculture:stone_essence', 'up'); e.player.swingArm(Hand.MAIN_HAND);}}
      
    }
  }

})

onEvent('item.right_click', event => {
  if (event.item.id === "bloodmagic:sacrificialdagger")
  {
    if (Math.random() > 0.9) {event.player.give("biomancy:flesh_bits")}
  }
})


let lastClickTime = 0;

onEvent('item.right_click', event => 
{
    if (event.item.id === "kubejs:radianced_invincibility_talisman")
    {
        event.player.addItemCooldown("kubejs:radianced_invincibility_talisman", 100)
        event.server.runCommandSilent('/effect give ' + event.player.displayName.getString() + " ob_core:invulnerability" + " 1000000 10 true")
        event.server.runCommandSilent('/effect give ' + event.player.displayName.getString() + " ob_core:massacre" + " 60 10 true")
        event.server.runCommandSilent('/execute as ' + event.player.displayName.getString() + ' at @s run playsound projecte:charge player @a ~ ~ ~')
        event.server.runCommandSilent('/kill @e[type=minecraft:wither]')
    }
})