// priority : 10000000
onEvent('recipes', event => {

//watch of flowing time

event.remove({id : 'projecte:watch_of_flowing_time'})
event.remove({id : 'avariria:infinity_catalyst'})


//infinty catalyst
event.recipes.avaritia.extreme_shaped({pattern: 
    [
    'hNeNqNcNd',
    'Nq     qN',
    'RN NJN NU',
    'N MIDGM N',
    'S LBACL W',
    'O MFEHM O',
    'TO OKO OY',
    'Oq     qO',
    'gOZOaObOf',
    ], key: 
    {
        q: {item: 'avaritia:matter_cluster'},
        A: {item: 'draconicevolution:reactor_core',},
        B: {item: 'ftbic:antimatter',},
        C: {item: 'ae2:quantum_entangled_singularity',},
        D: {item: 'ae2:singularity',},
        E: {item: 'mysticalagradditions:creative_essence',},
        F: {item: 'extendedexchange:final_star_shard',},
        G: {item: 'gag:time_sand_pouch',},
        H: {item: 'gobber2:gobber2_foo_end',},
        I: {item: 'gobber2:dragon_star',},
        J: {item: 'avaritia:ultimate_stew',},
        K: {item: 'avaritia:cosmic_meatballs',},
        L: {item: 'avaritia:endest_pearl',},
        M: {item: 'avaritia:record_fragment',},
        N: {item: 'avaritia:crystal_matrix_block',}, //priority
        O: {item: 'avaritia:neutronium_block',}, //priority
        //P: {item: 'thermal:bamboo_block',}, //priority
        R: {item: 'avaritia:quartz_singularity',},
        S: {item: 'avaritia:copper_singularity',},
        T: {item: 'avaritia:tin_singularity',},
        U: {item: 'avaritia:lead_singularity',},
        W: {item: 'avaritia:silver_singularity',},
        Y: {item: 'avaritia:nickel_singularity',},
        Z: {item: 'avaritia:diamond_singularity',},
        a: {item: 'avaritia:emerald_singularity',},
        b: {item: 'avaritia:iridium_singularity',},
        c: {item: 'avaritia:netherite_singularity',},
        d: {item: 'avaritia:amethyst_singularity',},
        e: {item: 'avaritia:iron_singularity',},
        f: {item: 'avaritia:gold_singularity',},
        g: {item: 'avaritia:lapis_singularity',},
        h: {item: 'avaritia:redstone_singularity',},
        //i: {item: 'avaritia:singularity_singularity',},
    },
        result: 
        {
            item: "avaritia:infinity_catalyst"
        }
    }
    ).id('avaritia:infinity_catalyst');


//watch of flowing time
event.recipes.avaritia.extreme_shaped({pattern: 
[
'  AAAAA  ',
' AABBBAA ',
'AABCCCBAA',
'ABCCDCCBA',
'ABCDEDCBA',
'ABCCDCCBA',
'AABCCCBAA',
' AABBBAA ',
'  AAAAA  ',
], key: 
{
    A: {item: 'powah:nitro_crystal_block',},
    B: {item: 'projecte:red_matter_block',},
    C: {item: 'avaritia:crystal_matrix_block',},
    D: {item: 'extendedexchange:refined_link',},
    E: {item: 'minecraft:clock',},
},
    result: 
    {
        item: "projecte:watch_of_flowing_time"
    }
}
).id('projecte:watch_of_flowing_time');


//draconium essence

event.recipes.avaritia.extreme_shaped({pattern: 
[
'XXXXXXXXX',
'XAAAAAAAX',
'XAAAAAAAX',
'XAAAAAAAX',
'XAAAMAAAX',
'XAAAAAAAX',
'XAAAAAAAX',
'XAAAAAAAX',
'XXXXXXXXX',
], key: 
{
    A: {item: 'mysticalagriculture:starmetal_essence',},
    X: {item: 'mysticalagriculture:manyullyn_essence',},
    M: {item: 'mysticalagradditions:insanium_essence',},
},
    result: 
    {
        item: "mysticalagriculture:draconium_essence"
    }
})
        
 
})

onEvent('block.left_click', event => {

    if (String(event.block.id) === 'minecraft:bedrock')
    {
        if (String(event.player.getMainHandItem().id) === 'avaritia:infinity_pickaxe')
        {
            event.block.popItem('bedrock')
            let pos = event.block.getPos();
            event.server.runCommandSilent(`/setblock ${pos.getX().toString()} ${pos.getY().toString()} ${pos.getZ().toString()} minecraft:air`)
        }
    }
})
