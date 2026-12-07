import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';

// Theme, Language & Toast Providers
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { LanguageProvider, useLanguage } from './src/i18n/LanguageContext';
import { ToastProvider, useToast } from './src/components/ui/Toast';
import { playNotificationSound } from './src/utils/soundHelper';

// Auth Screens
import {
  SplashScreen,
  WelcomeScreen,
  LoginScreen,
  OtpVerificationScreen,
  RoleSelectionScreen,
  UserRole,
  CompleteProfileScreen,
  UserProfileData,
} from './src/screens/auth';

// Customer & Settings Screens
import {
  CustomerDashboardScreen,
  CustomerWelcomeScreen,
  CustomerProfileScreen,
  ProfileScreen,
  DeleteAccountScreen,
  ChangePhoneScreen,
  EditProfileScreen,
  NotificationsScreen,
  SafetyScreen,
  PostJobScreen,
  CustomerChatScreen,
  ChatConversationScreen,
  ChatHistoryScreen,
  MyJobsScreen,
  JobHistoryScreen,
  JobDetailsScreen,
  CancelJobScreen,
  ReviewsScreen,
  JobMessagesScreen,
  ExploreServicesScreen,
} from './src/screens/customer';
import { JobItem, PostedWaitingJobItem } from './src/data/jobsData';
import {
  SettingsScreen,
  LanguageSelectionScreen,
  ThemeSelectionScreen,
  NotificationSettingsScreen,
  TermsAndConditionsScreen,
  PrivacyPolicyScreen,
  AboutScreen,
  HelpCenterScreen,
  ContactSupportScreen,
  HowItWorksScreen,
} from './src/screens/settings';

// Navigation Animation
import { ScreenTransition, TransitionDirection } from './src/components/navigation/ScreenTransition';

type AppScreen =
  | 'splash'
  | 'welcome'
  | 'login'
  | 'otp'
  | 'role_selection'
  | 'complete_profile'
  | 'customer_welcome'
  | 'customer_dashboard'
  | 'customer_profile'
  | 'settings'
  | 'language_selection'
  | 'theme_selection'
  | 'notifications'
  | 'notification_settings'
  | 'terms'
  | 'privacy_policy'
  | 'about'
  | 'profile'
  | 'delete_account'
  | 'change_phone'
  | 'edit_profile'
  | 'help_center'
  | 'contact_support'
  | 'safety'
  | 'post_job'
  | 'customer_chat'
  | 'chat_conversation'
  | 'chat_history'
  | 'my_jobs'
  | 'job_history'
  | 'job_details'
  | 'cancel_job'
  | 'user_reviews'
  | 'how_it_works'
  | 'job_messages'
  | 'explore_services';

function MainApp() {
  const { showToast } = useToast();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  // Stack-based Navigation History
  const [screenStack, setScreenStack] = useState<AppScreen[]>(['customer_dashboard']);
  const currentScreen = screenStack[screenStack.length - 1] || 'customer_dashboard';

  const [direction, setDirection] = useState<TransitionDirection>('none');
  const [phoneNumber, setPhoneNumber] = useState('+92 300 1234567');
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [userProfile, setUserProfile] = useState<UserProfileData | undefined>({
    name: 'Muhammad Ali',
    avatarKey: 'customer_1',
    role: 'customer',
    city: 'Lahore',
    province: 'Punjab',
  });
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [selectedWaitingJob, setSelectedWaitingJob] = useState<PostedWaitingJobItem | null>(null);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState<boolean>(true);

  // Navigate to a new screen (push to history or reset)
  const navigateTo = useCallback(
    (
      screen: AppScreen,
      dir: TransitionDirection = 'forward',
      options?: { reset?: boolean; replace?: boolean }
    ) => {
      setDirection(dir);
      setScreenStack((prev) => {
        if (options?.reset) {
          return [screen];
        }
        if (options?.replace) {
          const copy = [...prev];
          copy[copy.length - 1] = screen;
          return copy;
        }
        if (prev[prev.length - 1] === screen) {
          return prev;
        }
        // Avoid loops: if navigating backward to an earlier screen in history, trim forward stack
        const existingIdx = prev.indexOf(screen);
        if (existingIdx !== -1 && dir === 'backward') {
          return prev.slice(0, existingIdx + 1);
        }
        return [...prev, screen];
      });
    },
    []
  );

  // Stack-based Back Navigation (Pops actual previous screen)
  const goBack = useCallback((): boolean => {
    let handled = false;
    setScreenStack((prev) => {
      if (prev.length > 1) {
        setDirection('backward');
        handled = true;
        return prev.slice(0, prev.length - 1);
      }
      return prev;
    });
    return handled;
  }, []);

  // Android System / Hardware Back Button Handler
  const lastBackPressRef = useRef<number>(0);
  useEffect(() => {
    const onHardwareBackPress = () => {
      // 1. If we have previous screens in history, pop to the actual previous screen
      if (screenStack.length > 1) {
        goBack();
        return true; // Handled, prevent app exit
      }

      // 2. Root screen reached: Prevent accidental app exits with double tap requirement
      const now = Date.now();
      if (now - lastBackPressRef.current < 2000) {
        BackHandler.exitApp();
        return true;
      }

      lastBackPressRef.current = now;
      showToast({
        type: 'info',
        title: isUrdu ? 'باہر نکلیں' : 'Exit App',
        message: isUrdu
          ? 'ایپ بند کرنے کے لیے دوبارہ بیک دبائیں'
          : 'Press back again to exit',
      });
      return true;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onHardwareBackPress
    );
    return () => subscription.remove();
  }, [screenStack, goBack, isUrdu, showToast]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: currentScreen === 'welcome' ? '#DC2626' : isDark ? '#121212' : '#FFFFFF',
        },
      ]}
    >
      {currentScreen === 'splash' && (
        <SplashScreen
          duration={2000}
          onFinish={() => navigateTo('welcome', 'none', { reset: true })}
        />
      )}

      {currentScreen !== 'splash' && (
        <ScreenTransition screenKey={currentScreen} direction={direction}>
          {currentScreen === 'welcome' && (
            <WelcomeScreen
              onCreateAccount={() => {
                setAuthMode('signup');
                navigateTo('login', 'forward');
              }}
              onLogin={() => {
                setAuthMode('login');
                navigateTo('login', 'forward');
              }}
              onOpenDashboard={() => {
                if (!userProfile) {
                  setUserProfile({
                    name: 'Muhammad Ali',
                    avatarKey: 'customer_1',
                    role: 'customer',
                    city: 'Lahore',
                    province: 'Punjab',
                  });
                }
                setSelectedRole('customer');
                navigateTo('customer_dashboard', 'none', { reset: true });
              }}
              onNavigateScreen={(screen) => {
                if (screen === 'customer_dashboard' && !userProfile) {
                  setUserProfile({
                    name: 'Muhammad Ali',
                    avatarKey: 'customer_1',
                    role: 'customer',
                    city: 'Lahore',
                    province: 'Punjab',
                  });
                }
                navigateTo(screen as AppScreen, 'forward');
              }}
            />
          )}
          {currentScreen === 'login' && (
            <LoginScreen
              onBack={goBack}
              onSuccess={(phone) => {
                setPhoneNumber(phone);
                navigateTo('otp', 'forward');
              }}
            />
          )}
          {currentScreen === 'otp' && (
            <OtpVerificationScreen
              phoneNumber={phoneNumber}
              onBack={goBack}
              onVerifySuccess={(code) => {
                if (authMode === 'signup') {
                  navigateTo('role_selection', 'forward');
                } else {
                  navigateTo('customer_dashboard', 'forward', { reset: true });
                  showToast({
                    type: 'success',
                    title: 'Welcome Back!',
                    message: `Logged in successfully to Sazgar`,
                  });
                }
              }}
            />
          )}
          {currentScreen === 'role_selection' && (
            <RoleSelectionScreen
              onBack={goBack}
              onSelectRole={(role: UserRole) => {
                setSelectedRole(role);
                navigateTo('complete_profile', 'forward');
              }}
            />
          )}
          {currentScreen === 'complete_profile' && (
            <CompleteProfileScreen
              initialRole={selectedRole}
              onBack={goBack}
              onCompleteProfile={(profile: UserProfileData) => {
                setUserProfile(profile);
                if (selectedRole === 'customer') {
                  navigateTo('customer_welcome', 'forward');
                } else {
                  showToast({
                    type: 'success',
                    title: 'Account Ready',
                    message: `Welcome, ${profile.name}! Worker dashboard coming next.`,
                  });
                }
              }}
            />
          )}
          {currentScreen === 'customer_welcome' && (
            <View style={StyleSheet.absoluteFill}>
              <CustomerDashboardScreen
                userProfile={userProfile}
                onOpenWelcome={() => navigateTo('customer_welcome', 'none')}
                onLogout={() => navigateTo('welcome', 'backward', { reset: true })}
                onOpenSettings={() => navigateTo('settings', 'forward')}
                onOpenSafety={() => navigateTo('safety', 'forward')}
                onOpenNotifications={() => navigateTo('notifications', 'forward')}
                onOpenProfile={() => {
                  navigateTo('customer_profile', 'forward');
                }}
                onOpenHowItWorks={() => navigateTo('how_it_works', 'forward')}
              />
              <CustomerWelcomeScreen
                onContinueToDashboard={() => navigateTo('customer_dashboard', 'none', { reset: true })}
              />
            </View>
          )}
          {currentScreen === 'customer_dashboard' && (
            <CustomerDashboardScreen
              userProfile={userProfile}
              onUpdateProfile={(updated) => setUserProfile(updated)}
              onOpenWelcome={() => navigateTo('customer_welcome', 'none')}
              onLogout={() => navigateTo('welcome', 'backward', { reset: true })}
              onOpenSettings={() => navigateTo('settings', 'forward')}
              onOpenProfile={() => {
                navigateTo('customer_profile', 'forward');
              }}
              onOpenHelpCenter={() => navigateTo('help_center', 'forward')}
              onOpenContactSupport={() => navigateTo('contact_support', 'forward')}
              hasUnreadNotifications={hasUnreadNotifications}
              onOpenNotifications={() => {
                setHasUnreadNotifications(false);
                navigateTo('notifications', 'forward');
              }}
              onOpenSafety={() => navigateTo('safety', 'forward')}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenExploreServices={() => navigateTo('explore_services', 'forward')}
              onOpenChat={() => navigateTo('customer_chat', 'forward')}
              onOpenChatHistory={() => navigateTo('chat_history', 'forward')}
              onOpenMyJobs={() => navigateTo('my_jobs', 'forward')}
              onReportIssue={() => {
                showToast({
                  type: 'warning',
                  title: isUrdu ? 'مسئلہ رپورٹ کریں' : 'Report an Issue',
                  message: isUrdu
                    ? 'آپ کا مسئلہ درج کر لیا گیا ہے، ہماری ٹیم جلد رابطہ کرے گی'
                    : 'Your issue has been reported. Our team will review it shortly',
                });
              }}
              onWorkerMode={() => {
                showToast({
                  type: 'info',
                  title: isUrdu ? 'ورکر موڈ' : 'Worker Mode',
                  message: isUrdu ? 'ورکر موڈ جلد شروع ہو رہا ہے!' : 'Worker Mode coming soon!',
                });
              }}
              onOpenHowItWorks={() => navigateTo('how_it_works', 'forward')}
            />
          )}
          {currentScreen === 'customer_profile' && (
            <CustomerProfileScreen
              userProfile={userProfile}
              phoneNumber={phoneNumber}
              onBack={goBack}
              onOpenHome={() => navigateTo('customer_dashboard', 'backward')}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenHelpCenter={() => navigateTo('help_center', 'forward')}
              onOpenChat={() => navigateTo('customer_chat', 'forward')}
              onOpenSettings={() => {
                navigateTo('profile', 'forward');
              }}
              onOpenMyJobs={() => {
                navigateTo('my_jobs', 'forward');
              }}
              onOpenReviews={() => {
                navigateTo('user_reviews', 'forward');
              }}
              onLogout={() => navigateTo('welcome', 'backward', { reset: true })}
            />
          )}
          {currentScreen === 'settings' && (
            <SettingsScreen
              userProfile={userProfile}
              onUpdateProfile={(updated) => setUserProfile(updated)}
              onBack={goBack}
              onLogout={() => navigateTo('welcome', 'backward', { reset: true })}
              onOpenLanguage={() => navigateTo('language_selection', 'forward')}
              onOpenTheme={() => navigateTo('theme_selection', 'forward')}
              onOpenNotifications={() => {
                navigateTo('notifications', 'forward');
              }}
              onOpenTerms={() => navigateTo('terms', 'forward')}
              onOpenPrivacy={() => navigateTo('privacy_policy', 'forward')}
              onOpenAbout={() => navigateTo('about', 'forward')}
              onOpenHelpCenter={() => navigateTo('help_center', 'forward')}
              onOpenContactSupport={() => navigateTo('contact_support', 'forward')}
              onOpenProfile={() => {
                navigateTo('profile', 'forward');
              }}
              onOpenHowItWorks={() => navigateTo('how_it_works', 'forward')}
            />
          )}
          {currentScreen === 'language_selection' && (
            <LanguageSelectionScreen
              onBack={goBack}
            />
          )}
          {currentScreen === 'theme_selection' && (
            <ThemeSelectionScreen
              onBack={goBack}
            />
          )}
          {currentScreen === 'notifications' && (
            <NotificationsScreen
              onBack={goBack}
              onOpenSettings={() => navigateTo('notification_settings', 'forward')}
            />
          )}
          {currentScreen === 'notification_settings' && (
            <NotificationSettingsScreen
              onBack={goBack}
            />
          )}
          {currentScreen === 'terms' && (
            <TermsAndConditionsScreen
              onBack={goBack}
            />
          )}
          {currentScreen === 'privacy_policy' && (
            <PrivacyPolicyScreen
              onBack={goBack}
            />
          )}
          {currentScreen === 'about' && (
            <AboutScreen
              onBack={goBack}
            />
          )}
          {currentScreen === 'help_center' && (
            <HelpCenterScreen
              onBack={goBack}
              onNavigateContactSupport={() => navigateTo('contact_support', 'forward')}
            />
          )}
          {currentScreen === 'contact_support' && (
            <ContactSupportScreen
              onBack={goBack}
              onNavigateHelpCenter={() => navigateTo('help_center', 'forward')}
            />
          )}
          {currentScreen === 'how_it_works' && (
            <HowItWorksScreen
              onBack={goBack}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenProfile={() => navigateTo('customer_profile', 'forward')}
              onOpenSettings={() => navigateTo('settings', 'forward')}
              onOpenSafety={() => navigateTo('safety', 'forward')}
              onOpenHelpCenter={() => navigateTo('help_center', 'forward')}
            />
          )}
          {currentScreen === 'profile' && (
            <ProfileScreen
              userProfile={userProfile}
              phoneNumber={phoneNumber}
              onUpdateProfile={(updated) => setUserProfile(updated)}
              onBack={goBack}
              onNavigateDeleteAccount={() => navigateTo('delete_account', 'forward')}
              onNavigateChangePhone={() => navigateTo('change_phone', 'forward')}
              onNavigateEditProfile={() => navigateTo('edit_profile', 'forward')}
              onLogout={() => navigateTo('welcome', 'backward', { reset: true })}
            />
          )}
          {currentScreen === 'delete_account' && (
            <DeleteAccountScreen
              onBack={goBack}
              onSuccessDelete={() => {
                setUserProfile(undefined);
                navigateTo('welcome', 'backward', { reset: true });
              }}
            />
          )}
          {currentScreen === 'change_phone' && (
            <ChangePhoneScreen
              currentPhoneNumber={phoneNumber}
              onBack={goBack}
              onSuccess={(newNum) => {
                setPhoneNumber(newNum);
                goBack();
                playNotificationSound();
                showToast({
                  type: 'success',
                  title: isUrdu ? 'فون نمبر تبدیل ہو گیا!' : 'Phone Number Updated',
                  message: isUrdu
                    ? `آپ کا نیا نمبر ${newNum} کامیابی سے محفوظ ہو گیا ہے۔`
                    : `Your phone number has been updated to ${newNum}`,
                });
              }}
            />
          )}
          {currentScreen === 'edit_profile' && (
            <EditProfileScreen
              userProfile={userProfile}
              rating={4.9}
              completedJobs={32}
              onBack={goBack}
              onSave={(updated) => {
                setUserProfile(updated);
                goBack();
                playNotificationSound();
                showToast({
                  type: 'success',
                  title: isUrdu ? 'پروفائل تبدیل ہو گئی!' : 'Profile Updated',
                  message: isUrdu
                    ? 'آپ کی معلومات کامیابی کے ساتھ محفوظ ہو گئی ہیں'
                    : 'Your profile has been updated successfully',
                });
              }}
            />
          )}
          {currentScreen === 'safety' && (
            <SafetyScreen
              onBack={goBack}
            />
          )}
          {currentScreen === 'post_job' && (
            <PostJobScreen
              userProfile={userProfile}
              onBack={goBack}
              onOpenHome={() => navigateTo('customer_dashboard', 'backward')}
              onOpenMyJobs={() => navigateTo('my_jobs', 'forward')}
              onOpenChat={() => navigateTo('customer_chat', 'forward')}
              onOpenProfile={() => navigateTo('customer_profile', 'forward')}
              onSuccessPost={(job) => {
                showToast({
                  type: 'success',
                  title: isUrdu ? 'جاب فعال ہو گئی ہے' : 'Job Active',
                  message: `#${job.id} - ${job.title}`,
                });
                goBack();
              }}
            />
          )}
          {currentScreen === 'customer_chat' && (
            <CustomerChatScreen
              onBack={goBack}
              onSelectChat={(chat) => {
                setSelectedChat(chat);
                navigateTo('chat_conversation', 'forward');
              }}
              onOpenHome={() => navigateTo('customer_dashboard', 'backward')}
              onOpenMyJobs={() => navigateTo('my_jobs', 'forward')}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenProfile={() => navigateTo('customer_profile', 'forward')}
              onOpenChatHistory={() => navigateTo('chat_history', 'forward')}
            />
          )}
          {currentScreen === 'chat_conversation' && selectedChat && (
            <ChatConversationScreen
              chat={selectedChat}
              onBack={goBack}
            />
          )}
          {currentScreen === 'chat_history' && (
            <ChatHistoryScreen
              onBack={goBack}
              onOpenChat={(chat) => {
                setSelectedChat(chat);
                navigateTo('chat_conversation', 'forward');
              }}
              onOpenHome={() => navigateTo('customer_dashboard', 'backward')}
              onOpenMyJobs={() => navigateTo('my_jobs', 'forward')}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenProfile={() => navigateTo('customer_profile', 'forward')}
            />
          )}
          {currentScreen === 'my_jobs' && (
            <MyJobsScreen
              onBack={goBack}
              onOpenJobHistory={() => navigateTo('job_history', 'forward')}
              onOpenJobMessages={(job) => {
                setSelectedWaitingJob(job);
                navigateTo('job_messages', 'forward');
              }}
              onSelectJob={(job) => {
                setSelectedJob(job);
                navigateTo('job_details', 'forward');
              }}
              onStartChatting={(chatId, job) => {
                setSelectedChat({
                  id: chatId,
                  workerName: job.worker.name,
                  workerNameUr: job.worker.nameUr,
                  jobTitle: job.title,
                  jobTitleUr: job.titleUr,
                  avatar: job.worker.avatar,
                  isOnline: job.worker.isOnline,
                  messages: [],
                });
                navigateTo('chat_conversation', 'forward');
              }}
              onOpenHome={() => navigateTo('customer_dashboard', 'none')}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenChat={() => navigateTo('customer_chat', 'forward')}
              onOpenProfile={() => navigateTo('customer_profile', 'forward')}
            />
          )}
          {currentScreen === 'job_history' && (
            <JobHistoryScreen
              onBack={goBack}
              onSelectJob={(job) => {
                setSelectedJob(job);
                navigateTo('job_details', 'forward');
              }}
              onOpenHome={() => navigateTo('customer_dashboard', 'none')}
              onOpenMyJobs={() => navigateTo('my_jobs', 'none')}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenChat={() => navigateTo('customer_chat', 'forward')}
              onOpenProfile={() => navigateTo('customer_profile', 'forward')}
            />
          )}
          {currentScreen === 'job_details' && selectedJob && (
            <JobDetailsScreen
              job={selectedJob}
              onBack={goBack}
              onStartChatting={(chatId, job) => {
                setSelectedChat({
                  id: chatId,
                  workerName: job.worker.name,
                  workerNameUr: job.worker.nameUr,
                  jobTitle: job.title,
                  jobTitleUr: job.titleUr,
                  avatar: job.worker.avatar,
                  isOnline: job.worker.isOnline,
                  messages: [],
                });
                navigateTo('chat_conversation', 'forward');
              }}
              onOpenCancelScreen={(job) => {
                setSelectedJob(job);
                navigateTo('cancel_job', 'forward');
              }}
              onJobCancelled={(jobId) => {
                setSelectedJob((prev) =>
                  prev
                    ? {
                        ...prev,
                        status: 'cancelled',
                        statusLabel: 'Cancelled',
                        statusLabelUr: 'منسوخ شدہ',
                      }
                    : null
                );
              }}
              onJobCompleted={(jobId) => {
                setSelectedJob((prev) =>
                  prev
                    ? {
                        ...prev,
                        status: 'completed',
                        statusLabel: 'Completed',
                        statusLabelUr: 'مکمل شدہ',
                      }
                    : null
                );
              }}
            />
          )}
          {currentScreen === 'cancel_job' && selectedJob && (
            <CancelJobScreen
              job={selectedJob}
              onBack={goBack}
              onConfirmCancel={(jobId, reason) => {
                setSelectedJob((prev) =>
                  prev
                    ? {
                        ...prev,
                        status: 'cancelled',
                        statusLabel: 'Cancelled',
                        statusLabelUr: 'منسوخ شدہ',
                      }
                    : null
                );
                // Return to my_jobs
                navigateTo('my_jobs', 'backward');
              }}
            />
          )}
          {currentScreen === 'user_reviews' && (
            <ReviewsScreen
              onBack={goBack}
              onOpenHome={() => navigateTo('customer_dashboard', 'none')}
              onOpenMyJobs={() => navigateTo('my_jobs', 'none')}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenChat={() => navigateTo('customer_chat', 'forward')}
              onOpenProfile={() => navigateTo('customer_profile', 'backward')}
            />
          )}
          {currentScreen === 'job_messages' && selectedWaitingJob && (
            <JobMessagesScreen
              job={selectedWaitingJob}
              onBack={goBack}
              onChatWithWorker={(workerMsg, job) => {
                setSelectedChat({
                  id: workerMsg.id,
                  workerName: workerMsg.workerName,
                  workerNameUr: workerMsg.workerNameUr,
                  jobTitle: job.title,
                  jobTitleUr: job.titleUr,
                  avatar: workerMsg.avatar,
                  isOnline: workerMsg.isOnline,
                  messages: [],
                });
                navigateTo('chat_conversation', 'forward');
              }}
              onAcceptOffer={(workerMsg, job) => {
                playNotificationSound();
                showToast({
                  type: 'success',
                  title: isUrdu ? 'کاریگر منتخب ہو گیا!' : 'Worker Hired!',
                  message: isUrdu
                    ? `${workerMsg.workerNameUr} کو جاب سونپ دی گئی ہے`
                    : `${workerMsg.workerName} has been assigned to your job`,
                });
                goBack();
              }}
            />
          )}
          {currentScreen === 'explore_services' && (
            <ExploreServicesScreen
              onBack={goBack}
              onSelectService={(service) => {
                navigateTo('post_job', 'forward');
              }}
              onOpenHome={() => navigateTo('customer_dashboard', 'none')}
              onOpenMyJobs={() => navigateTo('my_jobs', 'forward')}
              onOpenPostJob={() => navigateTo('post_job', 'forward')}
              onOpenChat={() => navigateTo('customer_chat', 'forward')}
              onOpenProfile={() => navigateTo('customer_profile', 'forward')}
            />
          )}
        </ScreenTransition>
      )}

      <StatusBar
        style={currentScreen === 'welcome' ? 'light' : isDark ? 'light' : 'dark'}
      />
    </View>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    'MadaniArabic-Regular': require('./assets/fonts/MadaniArabic-Regular.ttf'),
    'MadaniArabic-Medium': require('./assets/fonts/MadaniArabic-Medium.ttf'),
    'MadaniArabic-SemiBold': require('./assets/fonts/MadaniArabic-SemiBold.ttf'),
    'MadaniArabic-Bold': require('./assets/fonts/MadaniArabic-Bold.ttf'),
    'MadaniArabic-Black': require('./assets/fonts/MadaniArabic-Black.ttf'),
    'MadaniArabic-Light': require('./assets/fonts/MadaniArabic-Light.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ThemeProvider>
        <LanguageProvider>
          <ToastProvider>
            <MainApp />
          </ToastProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
