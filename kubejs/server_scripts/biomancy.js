/*
    function bio_forge(ingredients_c, item_output, recipe_id) {

        const formated_ingredients = [];
        let item_count = '';
        let item_id = '';

        const string_split = [];

        for (let i = 0; i < ingredients_c.length; i++)
        {
            string_split = ingredients_c[i].split(' ')
            if (string_split.length === 1) {item_id = string_split[0]}
            if (string_split.length === 2)
            {
                item_count = string_split[0];
                item_id = string_split[1];
            }

            function check_for_count() {
                if (string_split.length === 2) {return item_count;}
                else if (string_split.length === 1) {return 1;}
                else {event.server.runCommandSilent('/say BIOMANCY FUNCTION ERROR >> Too many arguments specified')}
            }

            formated_ingredients[i] = {"ingredient":{"item":item_id},"count":1}
        }
        
        event.custom({
            "type":"biomancy:bio_forging",
            "ingredient_quantities": formated_ingredients,
            "result":{"item":item_output, "count":1},
            "bio_forge_tab":"biomancy:misc"}).id(recipe_id)
    }

    bio_forge(['2x minecraft:dirt'], 'minecraft:diamond', 'kupajs/lol')
*/