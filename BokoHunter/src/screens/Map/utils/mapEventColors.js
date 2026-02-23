const colors = {
  maroon: '#501214',
  gold: '#C9A227',
  blue: '#2F80ED',
  green: '#2F9E44',
  slate: '#302A2A',
};

export function getMarkerColorByType(type) {
  switch (type) {
    case 'sports':
      return colors.maroon;
    case 'social':
      return colors.gold;
   case 'photo':
      return colors.blue;
    case 'club':
      return colors.green;
    default:
      return colors.slate;
  }
}

export const markerLegendItems = ['sports', 'social', 'photo', 'club'];