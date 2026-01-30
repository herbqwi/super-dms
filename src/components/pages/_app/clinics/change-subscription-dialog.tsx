import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import type { ClinicsHook } from '@/hooks/pages/_app/clinics';
import { SUBSCRIPTION_PLANS } from '@/hooks/pages/_app/clinics';

interface ChangeSubscriptionDialogProps {
  clinics: ClinicsHook;
}

export function ChangeSubscriptionDialog(props: ChangeSubscriptionDialogProps) {
  const { t } = useTranslation();
  const clinics = props.clinics;

  return (
    <Dialog
      open={clinics.changeSubscriptionDialogOpen}
      onOpenChange={(open) => !open && clinics.closeChangeSubscriptionDialog()}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t('clinicsPage.changeSubscriptionDialog.title' as never)}
          </DialogTitle>
          <DialogDescription>
            {t('clinicsPage.changeSubscriptionDialog.description' as never, {
              name: clinics.selectedClinic?.name ?? ''
            })}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="plan">
              {t('clinicsPage.changeSubscriptionDialog.planLabel' as never)}
            </Label>
            <Select value={clinics.selectedPlan} onValueChange={clinics.handlePlanChange}>
              <SelectTrigger id="plan">
                <SelectValue placeholder={t('clinicsPage.changeSubscriptionDialog.selectPlan' as never)} />
              </SelectTrigger>
              <SelectContent>
                {SUBSCRIPTION_PLANS.map((plan) => (
                  <SelectItem key={plan} value={plan}>
                    {t(`clinicsPage.plans.${plan}` as never)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={clinics.closeChangeSubscriptionDialog}
            disabled={clinics.isChangingSubscription}
          >
            {t('common.cancel' as never)}
          </Button>
          <Button
            onClick={clinics.handleChangeSubscription}
            disabled={clinics.isChangingSubscription || !clinics.selectedPlan}
          >
            {clinics.isChangingSubscription
              ? t('common.saving' as never)
              : t('common.save' as never)}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
