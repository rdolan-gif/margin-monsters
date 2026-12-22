// Every monster recipe and every card scene in one place (base set + each region's file).
import { RECIPES as BASE_RECIPES, type Recipe } from './monsters';
import { BASE_SCENES } from './scenes';
import { setSceneRecipes, type Scene } from './scenekit';
import { CORNWALL_RECIPES, CORNWALL_SCENES } from './art-cornwall';
import { MANCHESTER_RECIPES, MANCHESTER_SCENES } from './art-manchester';
import { FYLDE_RECIPES, FYLDE_SCENES } from './art-fylde';
import { CORNWALL_A_RECIPES, CORNWALL_A_SCENES } from './art-cornwall-a';
import { CORNWALL_B_RECIPES, CORNWALL_B_SCENES } from './art-cornwall-b';
import { MANCHESTER_A_RECIPES, MANCHESTER_A_SCENES } from './art-manchester-a';
import { MANCHESTER_B_RECIPES, MANCHESTER_B_SCENES } from './art-manchester-b';
import { FYLDE_A_RECIPES, FYLDE_A_SCENES } from './art-fylde-a';
import { FYLDE_B_RECIPES, FYLDE_B_SCENES } from './art-fylde-b';
import { FA_CORNWALL_SCENES } from './art-fa-cornwall';
import { FA_MANCHESTER_SCENES } from './art-fa-manchester';
import { FA_FYLDE_SCENES } from './art-fa-fylde';
import { BACKDROPS_1 } from './art-bg-1';
import { EVO_JACKDAW_RECIPES, EVO_JACKDAW_SCENES } from './art-evo-jackdaw';
import { EVO_FOX_RECIPES, EVO_FOX_SCENES } from './art-evo-fox';
import { EVO_PC_RECIPES, EVO_PC_SCENES } from './art-evo-pc';
import { CW_A_RECIPES, CW_A_SCENES } from './art-cw-a';
import { CW_B_RECIPES, CW_B_SCENES } from './art-cw-b';
import { CW_C_RECIPES, CW_C_SCENES } from './art-cw-c';
import { CW_D_RECIPES, CW_D_SCENES } from './art-cw-d';
import { CW_E_RECIPES, CW_E_SCENES } from './art-cw-e';
import { CW_F_RECIPES, CW_F_SCENES } from './art-cw-f';
import { CW_G_RECIPES, CW_G_SCENES } from './art-cw-g';
import { MC_H_RECIPES, MC_H_SCENES } from './art-mc-h';
import { MC_I_RECIPES, MC_I_SCENES } from './art-mc-i';
import { MC_J_RECIPES, MC_J_SCENES } from './art-mc-j';
import { MC_K_RECIPES, MC_K_SCENES } from './art-mc-k';
import { MC_L_RECIPES, MC_L_SCENES } from './art-mc-l';
import { MC_M_RECIPES, MC_M_SCENES } from './art-mc-m';
import { MC_N_RECIPES, MC_N_SCENES } from './art-mc-n';
import { FY_P_RECIPES, FY_P_SCENES } from './art-fy-p';
import { FY_Q_RECIPES, FY_Q_SCENES } from './art-fy-q';
import { FY_R_RECIPES, FY_R_SCENES } from './art-fy-r';
import { FY_S_RECIPES, FY_S_SCENES } from './art-fy-s';
import { FY_T_RECIPES, FY_T_SCENES } from './art-fy-t';
import { BACKDROPS_2 } from './art-bg-2';

export const RECIPES: Record<string, Recipe> = { ...BASE_RECIPES, ...CORNWALL_RECIPES, ...MANCHESTER_RECIPES, ...FYLDE_RECIPES, ...CORNWALL_A_RECIPES, ...CORNWALL_B_RECIPES, ...MANCHESTER_A_RECIPES, ...MANCHESTER_B_RECIPES, ...FYLDE_A_RECIPES, ...FYLDE_B_RECIPES, ...EVO_JACKDAW_RECIPES, ...EVO_FOX_RECIPES, ...EVO_PC_RECIPES, ...CW_A_RECIPES, ...CW_B_RECIPES, ...CW_C_RECIPES, ...CW_D_RECIPES, ...CW_E_RECIPES, ...CW_F_RECIPES, ...CW_G_RECIPES, ...MC_H_RECIPES, ...MC_I_RECIPES, ...MC_J_RECIPES, ...MC_K_RECIPES, ...MC_L_RECIPES, ...MC_M_RECIPES, ...MC_N_RECIPES, ...FY_P_RECIPES, ...FY_Q_RECIPES, ...FY_R_RECIPES, ...FY_S_RECIPES, ...FY_T_RECIPES };
export const SCENES: Record<string, Scene> = { ...BASE_SCENES, ...CORNWALL_SCENES, ...MANCHESTER_SCENES, ...FYLDE_SCENES, ...CORNWALL_A_SCENES, ...CORNWALL_B_SCENES, ...MANCHESTER_A_SCENES, ...MANCHESTER_B_SCENES, ...FYLDE_A_SCENES, ...FYLDE_B_SCENES, ...FA_CORNWALL_SCENES, ...FA_MANCHESTER_SCENES, ...FA_FYLDE_SCENES, ...EVO_JACKDAW_SCENES, ...EVO_FOX_SCENES, ...EVO_PC_SCENES, ...CW_A_SCENES, ...CW_B_SCENES, ...CW_C_SCENES, ...CW_D_SCENES, ...CW_E_SCENES, ...CW_F_SCENES, ...CW_G_SCENES, ...MC_H_SCENES, ...MC_I_SCENES, ...MC_J_SCENES, ...MC_K_SCENES, ...MC_L_SCENES, ...MC_M_SCENES, ...MC_N_SCENES, ...FY_P_SCENES, ...FY_Q_SCENES, ...FY_R_SCENES, ...FY_S_SCENES, ...FY_T_SCENES };
/** Element backdrops for Common/Uncommon cards, keyed by element (e.g. 'rock'). */
export const BACKDROPS: Record<string, Scene> = { ...BACKDROPS_1, ...BACKDROPS_2 };
for (const [el, sc] of Object.entries(BACKDROPS)) SCENES['bg:' + el] = sc;

setSceneRecipes(RECIPES);
