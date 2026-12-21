onEvent('block.right_click', event => {

    function right_click_with(held_item, clicked_block, result_block)
    {
      if (event.player.getMainHandItem().id === held_item && event.player.isCrouching()) {
        if (event.block.id === clicked_block)
        {
          event.player.swingArm(Hand.MAIN_HAND);
          event.server.runCommandSilent("/setblock " + event.block.getX().toString() + " " + event.block.getY().toString() + " " + event.block.getZ().toString() + " " + result_block)
          event.server.runCommandSilent("/clear " + event.player.displayName.getString() + " " + held_item + " 1")
        }
      }
    }
  
  
    right_click_with("minecraft:big_dripleaf", 'extrastorage:block_1024k', 'avaritia:infinity_block')
  })