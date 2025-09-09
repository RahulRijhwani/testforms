/**
 * Registration Form App
 * @format
 */

import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  Platform,
  StatusBar,
  Modal,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  launchImageLibrary,
  launchCamera,
  ImagePickerResponse,
} from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import DropDownPicker from 'react-native-dropdown-picker';

import {
  userTypes,
  imagePickerOptions,
  getMaxDateOfBirth,
  colors,
} from './src/constants';
import {
  validateForm,
  formatDate,
  clearError,
  clearAllErrors,
} from './src/utils';
import { FormData, FormErrors } from './src/types';
import { styles } from './src/styles';
import Toast from 'react-native-toast-message';

const App = () => {
  const MAX_DOB = useMemo(() => getMaxDateOfBirth(), []);

  const [formData, setFormData] = useState<FormData>({
    profilePhoto: null,
    name: '',
    email: '',
    phone: '',
    dob: MAX_DOB,
    userType: '',
    gender: '',
  });

  const [errors, setErrors] = useState<FormErrors>(clearAllErrors());

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [tempDob, setTempDob] = useState<Date>(MAX_DOB);

  const [userTypeOpen, setUserTypeOpen] = useState(false);
  const [userTypeItems, setUserTypeItems] = useState(userTypes);

  const handleFormValidation = (): boolean => {
    const { isValid, errors: validationErrors } = validateForm(
      formData,
      MAX_DOB,
    );
    setErrors(validationErrors);
    return isValid;
  };

  const handleImagePicker = () => {
    Alert.alert('Select Profile Photo', 'Choose an option', [
      { text: 'Camera', onPress: () => openCamera() },
      { text: 'Photo Library', onPress: () => openImageLibrary() },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const openCamera = () => {
    launchCamera(imagePickerOptions, (response: ImagePickerResponse) => {
      if (response.assets && response.assets[0]) {
        setFormData(prev => ({
          ...prev,
          profilePhoto: response.assets![0].uri || null,
        }));
        setErrors(prev => clearError(prev, 'profilePhoto'));
      }
    });
  };

  const openImageLibrary = () => {
    launchImageLibrary(imagePickerOptions, (response: ImagePickerResponse) => {
      if (response.assets && response.assets[0]) {
        setFormData(prev => ({
          ...prev,
          profilePhoto: response.assets![0].uri || null,
        }));
        setErrors(prev => clearError(prev, 'profilePhoto'));
      }
    });
  };

  const openDobPicker = () => {
    setTempDob(formData.dob || MAX_DOB);
    setShowDatePicker(true);
  };

  const onDobChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
      if (selectedDate) {
        setFormData(prev => ({ ...prev, dob: selectedDate }));
        setErrors(prev => clearError(prev, 'dob'));
      }
    } else {
      // iOS - just update temp date, user will confirm with Done button
      if (selectedDate) {
        setTempDob(selectedDate);
      }
    }
  };

  const saveDob = () => {
    setFormData(prev => ({ ...prev, dob: tempDob }));
    setErrors(prev => clearError(prev, 'dob'));
    setShowDatePicker(false);
  };

  const closeDob = () => setShowDatePicker(false);

  const handleSubmit = () => {
    if (handleFormValidation()) {
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Registration form submitted successfully!',
      });
      console.log('Form Data:', formData);
    }
  };

  const handleRejection = () => {
    if (handleFormValidation()) {
      Toast.show({
        type: 'error',
        text1: 'Failed',
        text2: 'Registration Failed',
      });
      console.log('Form Data:', formData);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ flexGrow: 1 }}
          >
          <View style={styles.formContainer}>
            <Text style={styles.title}>Registration Form</Text>

            {/* Profile Photo */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Profile Photo *</Text>
              <TouchableOpacity
                style={styles.imagePicker}
                onPress={handleImagePicker}
                activeOpacity={0.8}
              >
                {formData.profilePhoto ? (
                  <Image
                    source={{ uri: formData.profilePhoto }}
                    style={styles.profileImage}
                  />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Text style={styles.imagePlaceholderText}>
                      Tap to select photo
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
              {!!errors.profilePhoto && (
                <Text style={styles.errorText}>{errors.profilePhoto}</Text>
              )}
            </View>

            {/* Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Name *</Text>
              <TextInput
                style={[styles.input, errors.name ? styles.inputError : null]}
                value={formData.name}
                onChangeText={text => {
                  setFormData(prev => ({ ...prev, name: text }));
                  setErrors(prev => clearError(prev, 'name'));
                }}
                placeholder="Enter your full name"
                placeholderTextColor="#999"
              />
              {!!errors.name && (
                <Text style={styles.errorText}>{errors.name}</Text>
              )}
            </View>

            {/* Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email *</Text>
              <TextInput
                style={[styles.input, errors.email ? styles.inputError : null]}
                value={formData.email}
                onChangeText={text => {
                  setFormData(prev => ({ ...prev, email: text }));
                  setErrors(prev => clearError(prev, 'email'));
                }}
                placeholder="Enter your email address"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {!!errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            {/* Phone */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Phone Number *</Text>
              <TextInput
                style={[styles.input, errors.phone ? styles.inputError : null]}
                value={formData.phone}
                onChangeText={text => {
                  setFormData(prev => ({ ...prev, phone: text }));
                  setErrors(prev => clearError(prev, 'phone'));
                }}
                placeholder="Enter your phone number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
              />
              {!!errors.phone && (
                <Text style={styles.errorText}>{errors.phone}</Text>
              )}
            </View>

            {/* Date of Birth (modal + Close/Save) */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Date of Birth *</Text>
              <TouchableOpacity
                style={[
                  styles.input,
                  styles.dateInput,
                  errors.dob ? styles.inputError : null,
                ]}
                onPress={openDobPicker}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.dateText,
                    formData.dob
                      ? styles.dateTextSelected
                      : styles.dateTextPlaceholder,
                  ]}
                >
                  {formData.dob
                    ? formatDate(formData.dob)
                    : 'Select your date of birth'}
                </Text>
              </TouchableOpacity>
              {!!errors.dob && (
                <Text style={styles.errorText}>{errors.dob}</Text>
              )}
            </View>

            {/* User Type (react-native-dropdown-picker inline) */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>User Type *</Text>

              {/* Important: wrapper with high zIndex to ensure dropdown overlays neighbors */}
              <View style={styles.ddWrapper}>
                <DropDownPicker
                  open={userTypeOpen}
                  value={formData.userType || null}
                  items={userTypeItems}
                  setOpen={setUserTypeOpen}
                  setItems={setUserTypeItems}
                  setValue={callback => {
                    const newValue =
                      typeof callback === 'function'
                        ? callback(formData.userType || null)
                        : callback;
                    setFormData(prev => ({
                      ...prev,
                      userType: (newValue as string) || '',
                    }));
                    setErrors(prev => clearError(prev, 'userType'));
                  }}
                  onChangeValue={val => {
                    setFormData(prev => ({
                      ...prev,
                      userType: (val as string) || '',
                    }));
                    setErrors(prev => clearError(prev, 'userType'));
                  }}
                  placeholder="Select user type"
                  searchable={false}
                  listMode="SCROLLVIEW"
                  disableBorderRadius={false}
                  style={[
                    styles.ddInput,
                    errors.userType ? styles.inputError : null,
                  ]}
                  dropDownContainerStyle={styles.ddDrop}
                  placeholderStyle={styles.ddPlaceholder}
                  selectedItemLabelStyle={styles.ddSelected}
                  labelStyle={styles.ddItemText}
                  arrowIconStyle={styles.ddArrowIcon}
                  tickIconStyle={styles.ddTickIcon}
                  zIndex={1000}
                  zIndexInverse={1000}
                  closeAfterSelecting={true}
                  showArrowIcon={true}
                  showTickIcon={true}
                  dropDownDirection="AUTO"
                />
              </View>

              {!!errors.userType && (
                <Text style={styles.errorText}>{errors.userType}</Text>
              )}
            </View>

            {/* Gender */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Gender *</Text>
              <View style={styles.radioContainer}>
                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() => {
                    setFormData(prev => ({ ...prev, gender: 'Male' }));
                    setErrors(prev => clearError(prev, 'gender'));
                  }}
                >
                  <View style={styles.radioCircle}>
                    {formData.gender === 'Male' && (
                      <View style={styles.radioSelected} />
                    )}
                  </View>
                  <Text style={styles.radioText}>Male</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() => {
                    setFormData(prev => ({ ...prev, gender: 'Female' }));
                    setErrors(prev => clearError(prev, 'gender'));
                  }}
                >
                  <View style={styles.radioCircle}>
                    {formData.gender === 'Female' && (
                      <View style={styles.radioSelected} />
                    )}
                  </View>
                  <Text style={styles.radioText}>Female</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.radioItem}
                  onPress={() => {
                    setFormData(prev => ({ ...prev, gender: 'Other' }));
                    setErrors(prev => clearError(prev, 'gender'));
                  }}
                >
                  <View style={styles.radioCircle}>
                    {formData.gender === 'Other' && (
                      <View style={styles.radioSelected} />
                    )}
                  </View>
                  <Text style={styles.radioText}>Other</Text>
                </TouchableOpacity>
              </View>
              {!!errors.gender && (
                <Text style={styles.errorText}>{errors.gender}</Text>
              )}
            </View>

            {/* Submit */}
            <View style={styles.bottomButtonContainer}>
              <TouchableOpacity
                style={[
                  styles.submitButton,
                  { backgroundColor: colors.danger },
                ]}
                onPress={handleRejection}
                activeOpacity={0.9}
              >
                <Text style={styles.submitButtonText}>Submit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmit}
                activeOpacity={0.9}
              >
                <Text style={styles.submitButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Date Picker - Different behavior for Android and iOS */}
        {Platform.OS === 'ios' ? (
          <Modal
            visible={showDatePicker}
            animationType="slide"
            transparent
            onRequestClose={closeDob}
          >
            <View style={styles.modalBackdrop}>
              <View style={styles.modalCard}>
                <View style={styles.modalHeader}>
                  <TouchableOpacity
                    onPress={closeDob}
                    style={styles.modalHeaderBtn}
                  >
                    <Text style={styles.modalHeaderBtnText}>Cancel</Text>
                  </TouchableOpacity>
                  <Text style={styles.modalTitle}>Select Date of Birth</Text>
                  <TouchableOpacity
                    onPress={saveDob}
                    style={styles.modalHeaderBtn}
                  >
                    <Text style={styles.modalHeaderBtnText}>Done</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.modalBody}>
                  <DateTimePicker
                    value={tempDob}
                    mode="date"
                    display="inline"
                    onChange={(event, selectedDate) => {
                      if (selectedDate) {
                        setTempDob(selectedDate);
                      }
                    }}
                    maximumDate={MAX_DOB}
                  />
                </View>
              </View>
            </View>
          </Modal>
        ) : (
          showDatePicker && (
            <DateTimePicker
              value={formData.dob}
              mode="date"
              display="default"
              onChange={onDobChange}
              maximumDate={MAX_DOB}
            />
          )
        )}
        <Toast />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
