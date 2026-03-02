import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vacanciesApi } from '../../api'
import { JobPostForm, type JobFormData } from '../../components/forms/JobPostForm'

export function PostJob() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (data: JobFormData) => {
    setLoading(true)
    try {
      await vacanciesApi.create({
        title: data.title,
        description: data.description,
        required_skills: data.required_skills,
        location: data.location,
        employment_type: data.employment_type,
        min_experience_years: data.min_experience_years ?? 0,
      })
      toast.success('Вакансия создана')
      navigate('/recruiter/jobs')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка')
      throw e
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Новая вакансия</h1>
      <div className="mt-6 max-w-2xl">
        <JobPostForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  )
}
