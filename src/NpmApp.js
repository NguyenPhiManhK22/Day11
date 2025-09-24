import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import NpmHome from './pages/NpmHome'
import NpmAbout from './pages/NpmAbout'
import NpmProduct from './pages/NpmProduct'
import NpmProductDetail from './pages/NpmProductDetail'
import NpmUsers from './pages/NpmUsers'
import NpmUserAdd from './pages/NpmUserAdd'
import NpmUserEdit from './pages/NpmUserEdit'
import NpmCategories from './pages/NpmCategories'
import NpmNotFound from './pages/NpmNotFound'
import NpmNavBar from './components/NpmNavBar'

export default function NpmApp() {
  return (
    <div className='container border'>
        <h1>API - Demo [Nguyễn Phi Mạnh]</h1>
        <hr/>
        <BrowserRouter>
            <NpmNavBar />
            <Routes>
                <Route path='/' element={<NpmHome  />} />
                <Route path='/about' element = {<NpmAbout />} />               

                {/* Nested route  */}
                <Route path='/products' element = {<NpmProduct />} >
                  <Route path=":id" element = {<NpmProductDetail />} />
                </Route>

                <Route path='/users' element = {<NpmUsers />}> </Route>
                <Route path="/users/add" element = {<NpmUserAdd />} />
                <Route path="/users/edit/:id" element = {<NpmUserEdit />} />

                <Route path='/categories' element = {<NpmCategories />}> </Route>

                {/* 404 page  */}
                <Route path='*' element = {<NpmNotFound />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}