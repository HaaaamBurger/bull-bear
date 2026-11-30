export const START_MENU_DIALOGS = {
  howToPlay: 'HOW_TO_PLAY',
  achievements: 'ACHIEVEMENTS',
} as const;

export type StartMenuDialog = (typeof START_MENU_DIALOGS)[keyof typeof START_MENU_DIALOGS];
