import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { PhoneFrame } from './components/layout/PhoneFrame'
import { usePrototype } from './context/PrototypeContext'
import HomeScreen from './screens/home/HomeScreen'
import QBankScreen from './screens/qbank/QBankScreen'
import QBankSubjectScreen from './screens/qbank/QBankSubjectScreen'
import VideosScreen from './screens/videos/VideosScreen'
import VideoSubjectScreen from './screens/videos/VideoSubjectScreen'
import TestsScreen from './screens/tests/TestsScreen'
import TestSeriesScreen from './screens/tests/TestSeriesScreen'
import TestAttemptScreen from './screens/tests/TestAttemptScreen'
import BuyScreen from './screens/buy/BuyScreen'
import ProfileScreen from './screens/profile/ProfileScreen'
import EditProfileScreen from './screens/profile/EditProfileScreen'
import SuperModeScreen from './screens/super-mode/SuperModeScreen'
import SampleQuestionScreen from './screens/shared/SampleQuestionScreen'
import SavedResourcesScreen from './screens/saved/SavedResourcesScreen'
import LockScreen from './screens/comeback/LockScreen'
import CheckInScreen from './screens/comeback/CheckInScreen'
import ActivityScreen from './screens/comeback/ActivityScreen'
import ReminderScreen from './screens/comeback/ReminderScreen'
import ProgressScreen from './screens/comeback/ProgressScreen'
import RestartScreen from './screens/comeback/RestartScreen'
import ChallengeScreen from './screens/comeback/ChallengeScreen'
import RecapScreen from './screens/comeback/RecapScreen'
import ScheduleUpdateScreen from './screens/comeback/ScheduleUpdateScreen'

const times = {
  '/home': '10:32',
  '/qbank': '10:33',
  '/videos': '10:33',
  '/tests': '10:33',
  '/buy': '10:34',
  '/profile': '10:34',
  '/super-mode': '11:01',
  '/lock': '10:32',
}

function StartRedirect() {
  const { isComeback } = usePrototype()
  return <Navigate to={isComeback ? '/lock' : '/home'} replace />
}

export default function App() {
  const location = useLocation()
  const time =
    times[location.pathname] ||
    (location.pathname.startsWith('/qbank')
      ? '10:33'
      : location.pathname.startsWith('/videos')
        ? '10:33'
        : location.pathname.startsWith('/tests')
          ? '10:34'
          : location.pathname.startsWith('/profile')
            ? '10:34'
            : location.pathname.startsWith('/saved')
              ? '10:34'
              : location.pathname.startsWith('/comeback')
                ? '10:32'
                : '10:32')

  return (
    <PhoneFrame time={time} lock={location.pathname === '/lock'}>
      <Routes>
        <Route path="/" element={<StartRedirect />} />
        <Route path="/lock" element={<LockScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/qbank" element={<QBankScreen />} />
        <Route path="/qbank/:subjectId" element={<QBankSubjectScreen />} />
        <Route path="/videos" element={<VideosScreen />} />
        <Route path="/videos/:subjectId" element={<VideoSubjectScreen />} />
        <Route path="/tests" element={<TestsScreen />} />
        <Route path="/tests/series/:seriesId" element={<TestSeriesScreen />} />
        <Route path="/tests/:testId" element={<TestAttemptScreen />} />
        <Route path="/buy" element={<BuyScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/profile/edit" element={<EditProfileScreen />} />
        <Route path="/super-mode" element={<SuperModeScreen />} />
        <Route path="/quiz" element={<SampleQuestionScreen />} />
        <Route path="/saved" element={<SavedResourcesScreen />} />
        <Route path="/comeback/check-in" element={<CheckInScreen />} />
        <Route path="/comeback/schedule" element={<ScheduleUpdateScreen />} />
        <Route path="/comeback/activity" element={<ActivityScreen />} />
        <Route path="/comeback/reminder" element={<ReminderScreen />} />
        <Route path="/comeback/progress" element={<ProgressScreen />} />
        <Route path="/comeback/restart" element={<RestartScreen />} />
        <Route path="/comeback/challenge" element={<ChallengeScreen />} />
        <Route path="/comeback/recap" element={<RecapScreen />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </PhoneFrame>
  )
}
