import { WelcomeScreen } from '../screens/WelcomeScreen';
import { CorrectAppScreen } from '../screens/CorrectAppScreen';
import { PermissionScreen } from '../screens/PermissionScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { OfferListCalendarScreen } from '../screens/OfferListCalendarScreen';
import { OfferListScreen } from '../screens/OfferListScreen';
import { OfferDetailScreen } from '../screens/OfferDetailScreen';
import { SupportScreen } from '../screens/SupportScreen';
import { EnRouteScreen } from '../screens/EnRouteScreen';
import { TapTargetLayer } from './TapTargetLayer';
import type { TrainingStep } from '../types/training';

interface ScreenProps {
  interacted?: boolean;
  onNext?: () => void;
}
const SCREENS: Record<string, React.ComponentType<ScreenProps>> = {
  'welcome': WelcomeScreen,
  'correct-app': CorrectAppScreen,
  'permission': PermissionScreen,
  'home': HomeScreen,
  'offer-list-calendar': OfferListCalendarScreen,
  'offer-list': OfferListScreen,
  'offer-detail': OfferDetailScreen,
  'support': SupportScreen,
  'en-route': EnRouteScreen,
};

interface Props {
  step: TrainingStep;
  showOverlay: boolean;
  interacted: boolean;
  onCorrect: () => void;
  onWrong: () => void;
  onNext?: () => void;
}

export function ScreenWithOverlay({ step, showOverlay, interacted, onCorrect, onWrong, onNext }: Props) {
  const ScreenComponent = step.screenKey ? SCREENS[step.screenKey] : null;

  if (!ScreenComponent) return null;

  return (
    <div className="relative w-full h-full">
      <ScreenComponent interacted={interacted} onNext={onNext} />

      {showOverlay && step.type === 'tap-target' && step.highlight && step.correctTarget && (
        <TapTargetLayer
          stepId={step.id}
          highlight={step.highlight}
          correctTarget={step.correctTarget}
          onCorrect={onCorrect}
          onWrong={onWrong}
        />
      )}
    </div>
  );
}
