onEvent('entity.hurt', event => {


    if (event.getPlayer !== null) {
        if (event.source.getPlayer().getMainHandItem().id == "minecraft:iron_ingot")
        {
            if (event.entity.displayName.getString() == 'Pig')
            {
                var targetPosition = new BlockPos(event.entity.getX(),event.entity.getY(),event.entity.getZ())
                let string_pos = event.entity.getX() + ' ' + event.entity.getY() + ' ' + event.entity.getZ()
                event.server.overworld.getBlock(targetPosition).popItem('tconstruct:pig_iron_ingot')
                event.server.runCommandSilent('/clear ' + event.source.getPlayer().displayName.getString() + " minecraft:iron_ingot" + " 1")
                event.server.runCommandSilent('/tp ' + event.entity.id + " 38103 310 18103");
                event.server.runCommandSilent('/playsound minecraft:block.anvil.land master @a ' + string_pos)
            }
        }
    }
})

