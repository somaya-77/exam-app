import SidebarLinks from '../molecules/SidebarLinks';
import Logo from '../molecules/Logo';
import UserInfo from '../molecules/UserInfo';

const Sidebar = () => {
  return (
    <aside className='fixed left-0 top-0 h-screen w-80 flex flex-col justify-between gap-12 bg-secondary p-8 z-50'>
      <div className='flex flex-col gap-12'>
        <Logo />
        <SidebarLinks />
      </div>

      <div>
        <UserInfo />
      </div>
    </aside>
  )
}

export default Sidebar
