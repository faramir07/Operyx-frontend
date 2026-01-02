import { StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Platform } from 'react-native';

/**
 * Helper para combinar estilos de manera segura cross-platform
 * En web: usa StyleSheet.flatten para evitar errores con null
 * En móvil: filtra valores null/false/undefined y devuelve array limpio o estilo único
 */
export function flattenStyle<T extends ViewStyle | TextStyle>(
  styles: Array<T | false | null | undefined> | T | false | null | undefined,
): StyleProp<T> {
  // Filtrar null/false/undefined antes de procesar
  if (Array.isArray(styles)) {
    const validStyles = styles.filter((s) => s != null && s !== false) as T[];
    if (validStyles.length === 0) {
      return undefined as StyleProp<T>;
    }

    if (Platform.OS === 'web') {
      // En web, NUNCA usar StyleSheet.flatten con arrays - causa "Failed to set indexed property"
      // Siempre combinar manualmente en un objeto único y plano
      if (validStyles.length === 1) {
        return validStyles[0] as StyleProp<T>;
      }
      // Combinar todos los estilos en un objeto plano usando spread operator
      // Spread operator es más seguro que Object.assign para objetos de StyleSheet
      return {
        ...validStyles[0],
        ...validStyles
          .slice(1)
          .reduce((acc, style) => ({ ...acc, ...style }), {}),
      } as StyleProp<T>;
    }

    // En móvil: devolver como array
    return validStyles as StyleProp<T>;
  }

  // Si no es array y es válido, devolverlo tal cual
  if (styles != null && styles !== false) {
    return styles as StyleProp<T>;
  }

  return undefined as StyleProp<T>;
}
