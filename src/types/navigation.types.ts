/**
 * Tipos de navegación globales para React Navigation
 */

export type RootStackParamList = {
  Home: undefined;
  ThreadList: undefined;
  ThreadDetail: { id: string };
  ThreadCreate: undefined;
  ThreadEdit: { id: string };
  ThreadMovement: { id: string };
  ThreadAdjustStock: { id: string };
  ProductSpecList: undefined;
  ProductSpecDetail: { id: string };
  ProductSpecCreate: undefined;
  ProductSpecEdit: { id: string };
};

// Declaración global para TypeScript
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
