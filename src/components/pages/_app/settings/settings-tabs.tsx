import { useTranslation } from 'react-i18next';

import type { SettingsTab } from '@/@types/pages/_app/settings';
import { type Tab, Tabs } from '@/components/common/custom-tabs';
import type { SettingsHook } from '@/hooks/pages/_app/settings';
import { TabAppearance } from './tab-appearance';
import { TabProfile } from './tab-profile';

interface SettingsTabsProps {
  settings: SettingsHook;
}

export function SettingsTabs(props: SettingsTabsProps) {
  const { t } = useTranslation();
  const tabs: Tab[] = [
    { label: t('settings.tabs.profile'), value: 'profile' },
    { label: t('settings.tabs.appearance'), value: 'appearance' }
  ];
  const handleTabChange = (value: string) => {
    if (value === props.settings.activeTab) {
      return;
    }
    const nextTab = value as SettingsTab;
    props.settings.setActiveTab(nextTab);
  };
  const renderTabContent = () => {
    switch (props.settings.activeTab) {
      case 'profile':
        return <TabProfile />;
      case 'appearance':
        return <TabAppearance settings={props.settings} />;
      default:
        return <TabProfile />;
    }
  };
  return (
    <div className="flex flex-col h-full overflow-hidden px-4 pb-4">
      <Tabs
        tabs={tabs}
        activeTab={props.settings.activeTab}
        onTabChange={handleTabChange}
        showAllTab={false}
      />
      <div className="flex-1 min-h-0 overflow-y-auto">{renderTabContent()}</div>
    </div>
  );
}
