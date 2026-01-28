import { CalendarCheckIcon } from '@phosphor-icons/react';
import { useNavigate } from '@tanstack/react-router';
import { format, parseISO } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { useTranslation } from 'react-i18next';

import { DialogWrapper } from '@/components/common/dialog-wrapper';
import { useDialogsStore } from '@/stores/dialogs';

export function NavigateToAppointmentDialog() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isOpen = useDialogsStore((state) => state.isOpen('navigateToAppointment'));
  const event = useDialogsStore((state) => state.getData('navigateToAppointment'));
  const closeFn = useDialogsStore((state) => state.close);
  const close = () => closeFn('navigateToAppointment');
  const locale = i18n.language === 'ar' ? ar : enUS;

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      close();
    }
  };

  const handleConfirm = () => {
    if (!event?.patientId || !event?.treatmentPlanId) {
      close();
      return;
    }

    close();
    navigate({
      to: '/treatment-plan/$patientId/$treatmentPlanId',
      params: {
        patientId: event.patientId,
        treatmentPlanId: event.treatmentPlanId
      },
      search: { scrollToAppointment: String(event.id) }
    });
  };

  if (!event) {
    return null;
  }

  const startDate = parseISO(event.startDate);
  const endDate = parseISO(event.endDate);
  const formattedDate = format(startDate, 'EEEE, d MMMM yyyy', { locale });
  const formattedTime = `${format(startDate, 'h:mm a', { locale })} - ${format(endDate, 'h:mm a', { locale })}`;

  return (
    <DialogWrapper
      open={isOpen}
      onOpenChange={handleOpenChange}
      title={t('bigCalendar.navigateToAppointment.title')}
      description={t('bigCalendar.navigateToAppointment.description')}
      icon={CalendarCheckIcon}
      cancelLabel={t('common.cancel')}
      confirmLabel={t('bigCalendar.navigateToAppointment.confirm')}
      confirmVariant="primary"
      onConfirm={handleConfirm}
    >
      <div className="px-6 pb-5 pt-3">
        <div className="rounded-lg border border-border-default bg-background-surface/50 p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <CalendarCheckIcon size={20} weight="duotone" className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-text-primary truncate">
                {event.patientName}
              </p>
              <p className="text-xs text-text-secondary">
                {event.user?.name}
              </p>
            </div>
          </div>
          <div className="border-t border-border-subtle pt-3 space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">{t('bigCalendar.navigateToAppointment.date')}</span>
              <span className="font-medium text-text-primary">{formattedDate}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">{t('bigCalendar.navigateToAppointment.time')}</span>
              <span className="font-medium text-text-primary">{formattedTime}</span>
            </div>
          </div>
        </div>
      </div>
    </DialogWrapper>
  );
}
