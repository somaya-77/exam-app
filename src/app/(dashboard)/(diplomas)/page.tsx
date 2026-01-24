'use client'
import { Header } from '@/components/atoms/Header'
import Icon from '@/components/atoms/Icon'
import Cart from '@/components/atoms/Cart'
import { Breadcrumb } from '@/components/atoms/Breadcrumb'
import {useDiplomasHook} from '@/hooks/use-diplomas'

export default function Page() {
  const { subjects, loadMore, page, numberOfPages } = useDiplomasHook()
  return (
    <>

      {/* <Breadcrumb items={[{ label: "Home", href: "/home" }]} /> */}
      <section className="flex flex-col gap-6 p-5">

        <Header title="Diplomas" icon="GraduationCap" />

        <ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-col-3 gap-2'>
          {subjects?.map((subject: any) => (
            <li
              key={subject._id}
            >
              <Cart subject={subject} />
            </li>
          ))}
        </ul>

        <div className="flex gap-2 mx-auto">
          <button
            onClick={loadMore}
            disabled={page === numberOfPages}
            className={`flex flex-col gap-2 items-center text-accent 
      ${page === numberOfPages ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:text-blue-600'}`}
          >
            Scroll to view more
            <Icon name="ChevronDown" className='text-gray-text' />
          </button>


          {/* {isFetching && <span className="ml-2">Loading...</span>} */}
        </div>
      </section>
    </>
  );
};


