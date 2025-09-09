import { StyleSheet } from 'react-native';
import { RFValue, RFPercentage } from 'react-native-responsive-fontsize';
import { colors, FONT_SIZE_BASE } from './constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  formContainer: {
    padding: RFPercentage(2.5),
    paddingBottom: RFPercentage(5),
  },
  title: {
    fontSize: RFValue(28, FONT_SIZE_BASE),
    fontWeight: 'bold',
    color: colors.dark,
    textAlign: 'center',
    marginBottom: RFPercentage(3.5),
  },
  inputContainer: {
    marginBottom: RFPercentage(2.5),
  },
  label: {
    fontSize: RFValue(16, FONT_SIZE_BASE),
    fontWeight: '600',
    color: colors.dark,
    marginBottom: RFPercentage(1),
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: RFPercentage(1),
    paddingHorizontal: RFPercentage(2),
    paddingVertical: RFPercentage(1.5),
    fontSize: RFValue(16, FONT_SIZE_BASE),
    backgroundColor: colors.white,
    minHeight: RFPercentage(6),
    color: colors.dark,
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorText: {
    color: colors.danger,
    fontSize: RFValue(14, FONT_SIZE_BASE),
    marginTop: RFPercentage(0.5),
  },

  imagePicker: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileImage: {
    width: RFPercentage(15),
    height: RFPercentage(15),
    borderRadius: RFPercentage(7.5),
    borderWidth: 2,
    borderColor: colors.primary,
  },
  imagePlaceholder: {
    width: RFPercentage(15),
    height: RFPercentage(15),
    borderRadius: RFPercentage(7.5),
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.light,
  },
  imagePlaceholderText: {
    color: colors.muted,
    fontSize: RFValue(14, FONT_SIZE_BASE),
    textAlign: 'center',
    paddingHorizontal: RFPercentage(1),
  },

  dateInput: {
    justifyContent: 'center',
  },
  dateText: {
    fontSize: RFValue(16, FONT_SIZE_BASE),
  },
  dateTextSelected: {
    color: colors.dark,
  },
  dateTextPlaceholder: {
    color: colors.muted,
  },

  ddWrapper: {
    zIndex: 1000,
    elevation: 1000,
    marginBottom: RFPercentage(0.5),
  },
  ddInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: RFPercentage(1),
    minHeight: RFPercentage(6),
    backgroundColor: colors.white,
    paddingHorizontal: RFPercentage(2),
    paddingVertical: RFPercentage(1.5),
  },
  ddDrop: {
    borderColor: colors.border,
    borderRadius: RFPercentage(1),
    backgroundColor: colors.white,
    borderWidth: 1,
    marginTop: RFPercentage(0.5),
    shadowColor: colors.dark,
    shadowOffset: {
      width: 0,
      height: RFPercentage(0.5),
    },
    shadowOpacity: 0.1,
    shadowRadius: RFPercentage(1),
    elevation: 5,
  },
  ddPlaceholder: {
    color: colors.muted,
    fontSize: RFValue(16, FONT_SIZE_BASE),
  },
  ddSelected: {
    fontWeight: '600',
    color: colors.primary,
    fontSize: RFValue(16, FONT_SIZE_BASE),
  },
  ddItem: {
    paddingHorizontal: RFPercentage(2),
    paddingVertical: RFPercentage(1.5),
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    minHeight: RFPercentage(6),
    justifyContent: 'center',
  },
  ddItemSelected: {
    backgroundColor: colors.primaryLight,
  },
  ddItemText: {
    fontSize: RFValue(16, FONT_SIZE_BASE),
    color: colors.dark,
  },
  ddItemTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  ddArrowIcon: {
    width: RFPercentage(2),
    height: RFPercentage(2),
  },
  ddTickIcon: {
    width: RFPercentage(2),
    height: RFPercentage(2),
  },

  radioContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: RFPercentage(2.5),
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: RFPercentage(1),
  },
  radioCircle: {
    width: RFPercentage(2.5),
    height: RFPercentage(2.5),
    borderRadius: RFPercentage(1.25),
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: RFPercentage(1),
  },
  radioSelected: {
    width: RFPercentage(1.25),
    height: RFPercentage(1.25),
    borderRadius: RFPercentage(0.625),
    backgroundColor: colors.primary,
  },
  radioText: {
    fontSize: RFValue(16, FONT_SIZE_BASE),
    color: colors.dark,
  },

  submitButton: {
    width: '45%',
    backgroundColor: colors.primary,
    paddingVertical: RFPercentage(2),
    borderRadius: RFPercentage(1),
    alignItems: 'center',
    marginTop: RFPercentage(2.5),
    minHeight: RFPercentage(6),
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: RFPercentage(0.5),
    },
    shadowOpacity: 0.3,
    shadowRadius: RFPercentage(1),
    elevation: 5,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: RFValue(18, FONT_SIZE_BASE),
    fontWeight: '600',
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    paddingHorizontal: RFPercentage(2),
  },
  modalCard: {
    backgroundColor: colors.white,
    borderRadius: RFPercentage(1.2),
    overflow: 'hidden',
  },
  modalHeader: {
    paddingHorizontal: RFPercentage(2),
    paddingVertical: RFPercentage(1.5),
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalHeaderBtn: {
    paddingHorizontal: RFPercentage(1),
    paddingVertical: RFPercentage(0.5),
  },
  modalHeaderBtnText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: RFValue(15, FONT_SIZE_BASE),
  },
  modalTitle: {
    fontWeight: '700',
    color: colors.dark,
    fontSize: RFValue(16, FONT_SIZE_BASE),
  },
  modalBody: {
    padding: RFPercentage(2),
    alignItems: 'center',
  },
  bottomButtonContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
});
