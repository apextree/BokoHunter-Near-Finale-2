import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: colors.cloud },
  listContent: { padding: 16, gap: 14 },
  listContentEmpty: { flexGrow: 1, justifyContent: 'center' },
  label: { color: colors.maroon, fontSize: 22, fontWeight: '800' },
  centeredLoader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerSpinner: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.maroon,
    marginTop: 14,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.slate + 'AA',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
});

export default styles;
