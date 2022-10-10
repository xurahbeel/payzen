import React, { useEffect, useState } from 'react';
import * as Yup from 'yup'
import {useFormik} from 'formik'
import { useAuth } from '../core/Auth';
import { register } from '../core/_requests';
import clsx from 'clsx';
import { PasswordMeterComponent } from '../../../utils/components';
import { Link, useNavigate } from 'react-router-dom';

const initialValues = {
    fullName: '',
    companyName: '',
    mobile: '',
    cnic: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
}

const registrationSchema = Yup.object().shape({
    fullName: Yup.string()
        .min(3, 'Minimum 3 characters')
        .max(50, 'Maximum 50 characters')
        .required('Full name is required'),
    companyName: Yup.string()
        .min(3, 'Minimum 3 characters')
        .max(50, 'Maximum 50 characters')
        .required('Company name is required'),
    mobile: Yup.string()
        .min(11, 'Minimum 11 digits')
        .max(11, 'Maximum 11 digits')
        .required('Mobile no is required'),
    cnic: Yup.string()
        .min(13, 'Minimum 13 digits')
        .max(13, 'Maximum 13 digits')
        .required('CNIC is required'),
    email: Yup.string()
        .email('Wrong email format')
        .min(3, 'Minimum 3 characters')
        .max(50, 'Maximum 50 characters')
        .required('Email is required'),
    username: Yup.string()
        .min(6, 'Minimum 6 characters')
        .max(11, 'Maximum 11 characters')
        .required('Username is required'),
    password: Yup.string()
        .min(6, 'Minimum 6 characters')
        .max(20, 'Maximum 20 characters')
        .required('Password is required'),
    confirmPassword: Yup.string()
        .required('Password confirmation is required')
        .when('password', {
            is: (val: string) => (val && val.length > 0 ? true : false),
            then: Yup.string().oneOf([Yup.ref('password')], "Password and Confirm Password didn't match"),
        }),
})


function Registration () {
    const [loading, setLoading] = useState(false)
    const {saveAuth, setCurrentUser} = useAuth()
    let navigate = useNavigate();

    const formik = useFormik({
        initialValues,
        validationSchema: registrationSchema,
        onSubmit: async (values, {setStatus, setSubmitting}) => {
          setLoading(true)
          try {
            const {data} = await register({
                email: values.email,
                fullName: values.fullName,
                companyName: values.companyName,
                mobile: values.mobile,
                username: values.username,
                cnic: values.cnic,
                password: values.password 
            })
            setCurrentUser(data)
            navigate('/auth/login')
          } catch (error) {
            console.error(error)
            saveAuth(undefined)
            setStatus('The registration details is incorrect')
            setSubmitting(false)
            setLoading(false)
          }
        },
      })

      useEffect(() => {
        PasswordMeterComponent.bootstrap()
      }, [])

    return (
        <div className="center-frmlogin-payzen center-frmlogin-payzenreg">
                <div className="rgba-bg">
                        <div className="">
                            <div className="clearfix mb-3">
                                <div className="title-login-payzen title-login-payzen2" data-aos="zoom-in-down" data-aos-duration="2000">Create an account</div>
                            </div>
                            <form 
                                onSubmit={formik.handleSubmit}
                                noValidate
                                id='register_form'
                                >
                                {formik.status ? (
                                    <div className='mb-lg-15 alert alert-danger'>
                                    <div className='alert-text font-weight-bold'>{formik.status}</div>
                                    </div>
                                ) : (
                                    <>
                                    </>
                                )}
                                <div className="col-sm-12 payzen-formgroup no-padding" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom" data-aos-duration="2000">
                                    <label className="payzen-label">FULL NAME</label>
                                    <input 
                                        className={
                                            clsx('form-control new-form-cntrl-payzen', 
                                                { 'is-invalid': formik.touched.fullName && formik.errors.fullName }, 
                                                { 'is-valid': formik.touched.fullName && !formik.errors.fullName }
                                            )
                                        }
                                        {...formik.getFieldProps('fullName')}
                                        type="text"
                                        id="fullName" 
                                        name="fullName" 
                                        autoComplete='off'/>
                                    {
                                        formik.touched.fullName && formik.errors.fullName && (
                                            <div className='invalid-feedback'> {formik.errors.fullName} </div>
                                        )
                                    }
                                </div>
                                <div className="col-sm-12 payzen-formgroup no-padding" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom" data-aos-duration="2000">
                                    <label className="payzen-label">COMPANY NAME</label>
                                    <input 
                                        className={
                                            clsx('form-control new-form-cntrl-payzen', 
                                                { 'is-invalid': formik.touched.companyName && formik.errors.companyName }, 
                                                { 'is-valid': formik.touched.companyName && !formik.errors.companyName }
                                            )
                                        }
                                        {...formik.getFieldProps('companyName')}
                                        type="text"
                                        id="companyName" 
                                        name="companyName" 
                                        autoComplete='off'/>
                                        {
                                            formik.touched.companyName && formik.errors.companyName && (
                                                <div className='invalid-feedback'> {formik.errors.companyName} </div>
                                            )
                                        }
                                </div>
                                <div className="col-sm-12 payzen-formgroup no-padding" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom" data-aos-duration="2000">
                                    <label className="payzen-label">EMAIL</label>
                                    <input 
                                        className={
                                            clsx('form-control new-form-cntrl-payzen', 
                                                { 'is-invalid': formik.touched.email && formik.errors.email }, 
                                                { 'is-valid': formik.touched.email && !formik.errors.email }
                                            )
                                        }
                                        {...formik.getFieldProps('email')}
                                        type="email"
                                        id="email" 
                                        name="email" 
                                        autoComplete='off'/>
                                        {
                                            formik.touched.email && formik.errors.email && (
                                                <div className='invalid-feedback'> {formik.errors.email} </div>
                                            )
                                        }
                                </div>
                                <div className="col-sm-12 payzen-formgroup no-padding" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom" data-aos-duration="2000">
                                    <label className="payzen-label">MOBILE NO.</label>
                                    <input 
                                        className={
                                            clsx('form-control new-form-cntrl-payzen', 
                                                { 'is-invalid': formik.touched.mobile && formik.errors.mobile }, 
                                                { 'is-valid': formik.touched.mobile && !formik.errors.mobile }
                                            )
                                        }
                                        {...formik.getFieldProps('mobile')}
                                        type="text"
                                        id="mobile" 
                                        name="mobile" 
                                        autoComplete='off'/>
                                        {
                                            formik.touched.email && formik.errors.mobile && (
                                                <div className='invalid-feedback'> {formik.errors.mobile} </div>
                                            )
                                        }
                                </div>
                                <div className="col-sm-12 payzen-formgroup no-padding" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom" data-aos-duration="2000">
                                    <label className="payzen-label">CNIC</label>
                                    <input 
                                        className={
                                            clsx('form-control new-form-cntrl-payzen', 
                                                { 'is-invalid': formik.touched.cnic && formik.errors.cnic }, 
                                                { 'is-valid': formik.touched.cnic && !formik.errors.cnic }
                                            )
                                        }
                                        {...formik.getFieldProps('cnic')}
                                        type="text"
                                        id="cnic" 
                                        name="cnic" 
                                        autoComplete='off'/>
                                        {
                                            formik.touched.email && formik.errors.cnic && (
                                                <div className='invalid-feedback'> {formik.errors.cnic} </div>
                                            )
                                        }
                                </div>
                                <div className="col-sm-12 payzen-formgroup no-padding" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom" data-aos-duration="2000">
                                    <label className="payzen-label">USERNAME</label>
                                    <input 
                                        className={
                                            clsx('form-control new-form-cntrl-payzen', 
                                                { 'is-invalid': formik.touched.username && formik.errors.username }, 
                                                { 'is-valid': formik.touched.username && !formik.errors.username }
                                            )
                                        }
                                        {...formik.getFieldProps('username')}
                                        type="text"
                                        id="username" 
                                        name="username" 
                                        autoComplete='off'/>
                                        {
                                            formik.touched.email && formik.errors.username && (
                                                <div className='invalid-feedback'> {formik.errors.username} </div>
                                            )
                                        }
                                </div>
                                <div className="col-sm-12 payzen-formgroup no-padding" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom" data-aos-duration="2000" data-kt-password-meter='true'>
                                    <div className='mb-1'>
                                        <label className='payzen-label'>PASSWORD</label>
                                        <div className='position-relative mb-3'>
                                            <input
                                            type='password'
                                            placeholder='Password'
                                            autoComplete='off'
                                            {...formik.getFieldProps('password')}
                                            className={clsx(
                                                'form-control new-form-cntrl-payzen',
                                                {
                                                'is-invalid': formik.touched.password && formik.errors.password,
                                                },
                                                {
                                                'is-valid': formik.touched.password && !formik.errors.password,
                                                }
                                            )}
                                            />
                                            {formik.touched.password && formik.errors.password && (
                                                <div className='invalid-feedback'> {formik.errors.password} </div>
                                            )}
                                        </div>
                                        {/* begin::Meter */}
                                        <div
                                            className='d-flex align-items-center mb-3'
                                            data-kt-password-meter-control='highlight'
                                        >
                                            <div className='flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2'></div>
                                            <div className='flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2'></div>
                                            <div className='flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2'></div>
                                            <div className='flex-grow-1 bg-secondary bg-active-success rounded h-5px'></div>
                                        </div>
                                        {/* end::Meter */}                  
                                    </div>
                                    <div className='text-muted'>
                                        Use 8 or more characters with a mix of letters, numbers & symbols.
                                    </div>
                                </div>
                                <div className="col-sm-12 payzen-formgroup no-padding" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom" data-aos-duration="2000">
                                    <label className="payzen-label">CONFIRM PASSWORD</label>
                                    <input 
                                        className={
                                            clsx('form-control new-form-cntrl-payzen', 
                                                { 'is-invalid': formik.touched.confirmPassword && formik.errors.confirmPassword }, 
                                                { 'is-valid': formik.touched.confirmPassword && !formik.errors.confirmPassword }
                                            )
                                        }
                                        {...formik.getFieldProps('confirmPassword')}
                                        type="password"
                                        id="confirmPassword" 
                                        name="confirmPassword" 
                                        autoComplete='off'/>
                                        {
                                            formik.touched.confirmPassword && formik.errors.confirmPassword && (
                                                <div className='invalid-feedback'> {formik.errors.confirmPassword} </div>
                                            )
                                        }
                                </div>
                                <div className="clearfix"></div>
                                <div className="col-sm-12 no-padding">
                                    <button 
                                        data-aos="flip-left"
                                        data-aos-easing="ease-out-cubic"
                                        data-aos-duration="2000"
                                        type='submit'
                                        id='sign_in_submit'
                                        className='btn-login-payzen'
                                        disabled={formik.isSubmitting || !formik.isValid}
                                        >
                                        {!loading && <span className='indicator-label'>Signup</span>}
                                        {loading && (
                                            <span className='indicator-progress' style={{display: 'block'}}>
                                            Please wait...
                                            <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                                            </span>
                                        )}
                                    </button>
                                
                                </div>
                                <div className="col-sm-12 no-padding">
                                    <label className="payzen-label"><Link to="/login">Already have and account?</Link></label>
                                </div>
                                <div className="col-sm-12 no-padding text-center">
                                    <label className="payzen-label text-center mt-4">By Registering you agree to Payzen <a href="/terms-policy">Terms of Services and Privacy Policy</a></label>
                                </div>
                            </form>
                        </div>
                </div>
            </div>
    );
}

export default Registration;

