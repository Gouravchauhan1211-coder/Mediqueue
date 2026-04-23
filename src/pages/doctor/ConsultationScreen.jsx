import { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Stethoscope, Plus, Trash2, Save, FileText, User } from 'lucide-react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardHeader, CardTitle, CardBody, CardFooter } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import Avatar from '@/components/ui/Avatar'
import { useQueue } from '@/hooks/useQueue'
import { medicalRecordSchema } from '@/utils/validators'
import { patientsService } from '@/services/patients.service'
import { useAuth } from '@/hooks/useAuth'
import { useDoctorProfile } from '@/hooks/useDoctorProfile'
import { PageLoader } from '@/components/ui/LoadingSpinner'
import toast from 'react-hot-toast'

export default function ConsultationScreen() {
  const { user } = useAuth()
  const { doctor, isLoading: isDoctorLoading } = useDoctorProfile(user?.id)
  const { currentPatient, updateStatus } = useQueue(doctor?.id)
  const [isSaving, setIsSaving] = useState(false)

  const { register, handleSubmit, control, formState: { errors }, reset } = useForm({
    resolver: zodResolver(medicalRecordSchema),
    defaultValues: {
      diagnosis: '',
      notes: '',
      prescription: [{ name: '', dosage: '', frequency: '', duration: '' }],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'prescription' })

  if (isDoctorLoading) return <PageLoader />



  const onSubmit = async (data) => {
    setIsSaving(true)
    try {
      await patientsService.addMedicalRecord({
        patient_id: currentPatient?.patient_id,
        doctor_id: doctor?.id,
        appointment_id: currentPatient?.appointment_id,
        diagnosis: data.diagnosis,
        prescription: data.prescription.filter(p => p.name),
        notes: data.notes,
      })
      await updateStatus(currentPatient?.id, 'completed', { completed_at: new Date().toISOString() })
      toast.success('Consultation saved & patient marked complete!')
      reset()
    } catch (err) {
      toast.error('Failed to save consultation')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <DashboardLayout title="Consultation Screen" subtitle="Record diagnosis and prescription">
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Patient Info */}
        {currentPatient ? (
          <Card className="border-2 border-primary-200 bg-primary-50/30">
            <CardBody className="p-4">
              <div className="flex items-center gap-4">
                <Avatar name={currentPatient.patient?.full_name} size="lg" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-surface-800 text-lg">{currentPatient.patient?.full_name}</h3>
                    <Badge variant="primary" dot pulse>In Consultation</Badge>
                  </div>
                  <p className="text-sm text-surface-500 mt-0.5">
                    Token: {currentPatient.token_number} • {currentPatient.patient?.phone}
                  </p>
                  <p className="text-xs text-surface-400 mt-1">
                    Type: {currentPatient.queue_type?.replace('_', ' ')}
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        ) : (
          <Card className="border-2 border-surface-200">
            <CardBody className="p-6 text-center">
              <User className="w-10 h-10 text-surface-300 mx-auto mb-2" />
              <p className="text-surface-500 text-sm">No patient currently in consultation.</p>
              <p className="text-xs text-surface-400">Call the next patient from the queue.</p>
            </CardBody>
          </Card>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Diagnosis */}
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-medical-600" /> Diagnosis
              </CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              <Input
                label="Primary Diagnosis"
                placeholder="e.g., Hypertension Stage 1, Type 2 Diabetes..."
                error={errors.diagnosis?.message}
                required
                {...register('diagnosis')}
              />
              <Textarea
                label="Clinical Notes"
                placeholder="Examination findings, patient history, observations..."
                rows={4}
                {...register('notes')}
              />
            </CardBody>
          </Card>

          {/* Prescription */}
          <Card className="mb-4">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary-600" /> Prescription
                </CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => append({ name: '', dosage: '', frequency: '', duration: '' })}
                >
                  <Plus className="w-4 h-4" /> Add Medicine
                </Button>
              </div>
            </CardHeader>
            <CardBody className="space-y-4">
              {fields.map((field, idx) => (
                <div key={field.id} className="bg-surface-50 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-surface-600 uppercase tracking-wide">
                      Medicine {idx + 1}
                    </p>
                    {fields.length > 1 && (
                      <Button type="button" variant="ghost" size="icon-sm" onClick={() => remove(idx)} className="text-danger-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Input placeholder="Medicine name" {...register(`prescription.${idx}.name`)} />
                    <Input placeholder="Dosage (e.g., 10mg)" {...register(`prescription.${idx}.dosage`)} />
                    <Input placeholder="Frequency (e.g., Twice daily)" {...register(`prescription.${idx}.frequency`)} />
                    <Input placeholder="Duration (e.g., 30 days)" {...register(`prescription.${idx}.duration`)} />
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => reset()}>Clear</Button>
            <Button type="submit" isLoading={isSaving} disabled={!currentPatient}>
              <Save className="w-4 h-4" />
              Save & Complete
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
