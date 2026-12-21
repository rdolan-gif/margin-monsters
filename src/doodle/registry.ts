// Every monster recipe and every card scene in one place (base set + each region's file).
import { RECIPES as BASE_RECIPES, type Recipe } from './monsters';
import { BASE_SCENES } from './scenes';
import { setSceneRecipes, type Scene } from './scenekit';
import { CORNWALL_RECIPES, CORNWALL_SCENES } from './art-cornwall';
import { MANCHESTER_RECIPES, MANCHESTER_SCENES } from './art-manchester';
import { FYLDE_RECIPES, FYLDE_SCENES } from './art-fylde';

export const RECIPES: Record<string, Recipe> = { ...BASE_RECIPES, ...CORNWALL_RECIPES, ...MANCHESTER_RECIPES, ...FYLDE_RECIPES };
export const SCENES: Record<string, Scene> = { ...BASE_SCENES, ...CORNWALL_SCENES, ...MANCHESTER_SCENES, ...FYLDE_SCENES };

setSceneRecipes(RECIPES);
