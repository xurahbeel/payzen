import { useFormik } from 'formik';
import React, { useEffect, useState, useMemo, useCallback } from 'react'
import * as Yup from 'yup'

import { savePermissions, updatePermissionsStatus, updatePermissions, getInterfaces, updateInterfacesStatus, updateInterfaces, saveInterfaces } from './../../../services/UserService';
import clsx from 'clsx';
import { stat } from 'fs';

let styleObj = {
    fontSize: 14,
    color: "#4a54f1",
    paddingTop: "100px"
}

let buttonStyles = {
  fontSize: 14,
  color:  "#4a54f1",
  margin: 5
}


const submitScheme = Yup.object().shape({
    interfaceName: Yup.string()
    .min(3, 'Minimum 3 character')
    .max(20, 'Maximum 20 character')
    .required('Name is required'),
  interfaceLink: Yup.string()
    .min(3, 'Minimum 3 symbols')
    .max(20, 'Maximum 20 symbols')
    .required('Link is required'),
    menuLocation: Yup.string(),
    parentLink: Yup.string(),
})

const initialValues = {
    interfaceName: '',
    interfaceLink: '',
    menuLocation:'',
    parentLink:''
}

function UserInterfaces(){

    
    //const columns: any = useMemo(() => COLUMNS, [])
    const [interfaces, setInterfaces] = useState<any>([])
    const [menuLocationSelect, setMenuLocationSelect] = useState('')

    const [menuLocations, setMenuLocation] = useState<any>(["OTHER", "SIDEBAR", "TOPBAR", "MAINMENU"])

    useEffect(() => {
      console.log("Call permissions List");
      
      getInterfacesList()
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [isSending, setIsSending] = useState(false)
  const sendStatusRequest = useCallback(async (id:any,status:any) => {
    // don't send again while we are sending
    if (isSending) return
    const postdata = {
      id: id,
      active: status
    }
    // update state
    setIsSending(true)
    // send the actual request
    await updateInterfacesStatus(postdata)
    // once the request is sent, update state again
    setIsSending(false)
  }, [isSending]) // update the callback if the state changes


    const [loading, setLoading] = useState(false)
    const [isPermissionUpdate, setPermissionUpdate] = useState(false)
    const [permissionId, setPermissionID] = useState(0)
    
    const formik = useFormik({
        initialValues,
        validationSchema: submitScheme,
        onSubmit: async (values, {setStatus, setSubmitting}) => {
          setLoading(true)
          var perId = 0 ;
          try {
            if(isPermissionUpdate){
              perId = permissionId
            }
            const postdata = {
              id : perId,
              interfaceType: values.interfaceName,
              interfaceLink : values.interfaceLink,
              parentInterface: '',
              menuLocation: menuLocationSelect
          }
          if(isPermissionUpdate){
            const response = await updateInterfaces(postdata)
          }else{
            const response = await saveInterfaces(postdata)
          }
            setSubmitting(false)
            setLoading(false)
            getInterfacesList()
            values.interfaceName = "";
            values.interfaceLink = "";
            setPermissionUpdate(false)
            setPermissionID(0)
            
          } catch (error) {
            console.error(error)
            // saveAuth(undefined)
            setStatus('The fail to submit')
            setSubmitting(false)
            setLoading(false)
            
          }
        },
      })

      const updateValues = (id:any,displayName:any,perType:any) =>{

        formik.values.interfaceName = displayName;
        formik.values.interfaceLink = perType;
        setPermissionUpdate(true);
        setPermissionID(id);

      }

    const getInterfacesList = async () => {
      const response = await getInterfaces();
      setInterfaces(response.data.content)
  }
    const updateStatus = async (id: any, status: any)=>{
      const postData = {
        id: id,
        activated: status
      }
     const {data} = await updateInterfacesStatus(postData)
     getInterfacesList()     
    }

    const meunLocationChangeHandler = (e: any) => {
      let menuText = '';
      if(e.target.value) {
        menuText = e.target.value
      }

      setMenuLocationSelect(menuText);
    }
   
    var rows = interfaces && interfaces.length > 0 && interfaces.map((row:any,index:any)=>{
      return  <tr key={index}>
                <td>{index+1}</td>
                <td>{row.id}</td>
                <td>{row.interfaceType}</td>
                <td>{row.interfaceLink}</td>
                <td>{row.menuLocation}</td>
                <td>{row.active === true ? 'true': 'falses'}</td>
                <td><button style={ buttonStyles} onClick={ async () => { await updateStatus(row.id,!row.active)}}>Update Status</button>
                <button style={ buttonStyles} onClick={()=>updateValues(row.id,row.interfaceType,row.interfaceLink)}>Update Interface</button></td>
            </tr>
    })

    return(
        <div className="container-fluid" style={styleObj}>
             <h3>Interfaces</h3>
            <div className="col-md-12">
             <div className="white-bg">
                <div className="float-right">
                    <button className="btn btn-grey ButtonRaast BtnRaastRed" type="submit" data-toggle="collapse" data-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample">Add Interface</button>
                </div>
                <div className="collapse" id="collapseExample" style={{backgroundColor:'white',padding:'20px'}}>
                  
                <form
                        onSubmit={formik.handleSubmit}
                        noValidate
                        id='login_form'
                        >
                        {formik.status ? (
                            <div className='mb-lg-15 alert alert-danger'>
                            <div className='alert-text font-weight-bold'>{formik.status}</div>
                            </div>
                        ) : (
                            <>
                            </>
                        )}
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <div><label className="labelName">Name</label></div>
                                <input 
                                className={
                                    clsx('w-100','border:#24234f',
                                        { 'is-invalid': formik.touched.interfaceName && formik.errors.interfaceName }, 
                                        { 'is-valid': formik.touched.interfaceName && !formik.errors.interfaceName }
                                    )
                                }
                                {...formik.getFieldProps('interfaceName')}
                                type="text"
                                id="interfaceName" 
                                name="interfaceName" 
                                autoComplete='off'/>
                            {
                                formik.touched.interfaceName && formik.errors.interfaceName && (
                                    <div className='invalid-feedback'> {formik.errors.interfaceName} </div>
                                )
                            }
                                {/* <input className="form-control RaastInput" type="text" placeholder="Name"/> */}
                            </div>
                            <div className="col-md-6 mb-3">
                                <div><label className="labelName">Link</label></div>
                                <input 
                                className={ 
                                    clsx('w-100',
                                        { 'is-invalid': formik.touched.interfaceLink && formik.errors.interfaceLink }, 
                                        { 'is-valid': formik.touched.interfaceLink && !formik.errors.interfaceLink }
                                    )
                                }
                                {...formik.getFieldProps('interfaceLink')}
                                type="text"
                                id="interfaceLink" 
                                name="interfaceLink" 
                                autoComplete='off'/>
                                    {
                                    formik.touched.interfaceLink && formik.errors.interfaceLink && (
                                        <div className='invalid-feedback'> {formik.errors.interfaceLink} </div>
                                    )
                                    }
                            </div>
                            <div  className="col-md-6 mb-3">
                            <div><label className="labelName">Menu Location</label></div>
                                
                                <select className='form-control' id="menuLocation" name="menuLocation" onChange={meunLocationChangeHandler}>
                                    <option value="">Select Menu Location</option>
                                    {
                                        menuLocations.map((menuLocation:any) =>(<option key={menuLocation} value={menuLocation}>{menuLocation}</option>))
                                    }
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <div><label className="labelName">Parent Link</label></div>
                                <input 
                                className={ 
                                    clsx('w-100',
                                        { 'is-invalid': formik.touched.parentLink && formik.errors.parentLink }, 
                                        { 'is-valid': formik.touched.parentLink && !formik.errors.parentLink }
                                    )
                                }
                                {...formik.getFieldProps('parentLink')}
                                type="text"
                                id="parentLink" 
                                name="parentLink" 
                                autoComplete='off'/>
                                    {
                                    formik.touched.parentLink && formik.errors.parentLink && (
                                        <div className='invalid-feedback'> {formik.errors.parentLink} </div>
                                    )
                                    }
                            </div>
                            <div className="clearfix"></div>
                            <div className="col-md-10">
                              <div className="float-right mt-4">
                                <button 
                                  data-aos="flip-left"
                                  data-aos-easing="ease-out-cubic"
                                  data-aos-duration="2000"
                                  type='submit'
                                  id='sign_in_submit'
                                  className='btn-login-payzen'
                                  disabled={formik.isSubmitting || !formik.isValid}
                                  >
                                  {!loading && <span className='indicator-label'>Save</span>}
                                  {loading && (
                                      <span className='indicator-progress' style={{display: 'block'}}>
                                      Please wait...
                                      <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                                      </span>
                                  )}
                                </button>
                                <button  className='btn-login-payzen' type='button' onClick={()=>{console.log("cancel button clicked")}}>Cancel</button>
                              </div>
                            </div>
                        </div>
                    </form>
                </div>
              </div>
            </div>
            <div style={{margin:'20px'}}>
                <table>
                    <thead>
                      <tr>
                    <th>Sr. No</th>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Link</th>
                    <th>Menu Location</th>
                    <th>Status</th>
                    <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                      {rows}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default UserInterfaces
