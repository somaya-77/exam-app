import MainLayout from '@/app/layout/MainLayout'

const LayoutProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <MainLayout>
      {children}
    </MainLayout>
  )
}

export default LayoutProvider
