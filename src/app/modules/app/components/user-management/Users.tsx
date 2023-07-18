import { ErrorMessage, Field, Form, Formik } from 'formik';
import React, { useState, useEffect } from 'react'
import * as Yup from 'yup'
import { getRoles, getUsers, saveUser, updateUser, updateUserStatus } from '../../../../services/UserService';
import { PasswordMeterComponent } from '../../../../utils/components';

// @Styles
let styleObj = {
    fontSize: 14,
    color: "#4a54f1",
    // paddingTop: "100px"
}

// @Schema
const userCreateScheme = Yup.object().shape({
    username: Yup.string().min(4, 'Minimum 4 character').max(11, 'Maximum 11 character').required('Username is required'),
    fullName: Yup.string().min(3, 'Minimum 3 symbols').max(50, 'Maximum 50 symbols').required('Fullname is required'),
    cnic: Yup.string().min(13).max(13).required('CNIC Required'),
    mobile: Yup.number().positive().required('Mobile is required'),
    email: Yup.string().email().required('Email is required'),
    roleId: Yup.number().required('Role type is required'),
    password: Yup.string().min(6, 'Minimum 6 characters').max(20, 'Maximum 20 characters').required('Password is required'),
    confirmPassword: Yup.string()
        .required('Password confirmation is required')
        .when('password', {
            is: (val: string) => (val && val.length > 0 ? true : false),
            then: Yup.string().oneOf([Yup.ref('password')], "Password and Confirm Password didn't match"),
        }),
})
const userUpdateScheme = Yup.object().shape({
    username: Yup.string().min(4, 'Minimum 4 character').max(11, 'Maximum 11 character').required('Username is required'),
    fullName: Yup.string().min(3, 'Minimum 3 symbols').max(50, 'Maximum 50 symbols').required('Fullname is required'),
    cnic: Yup.string().min(13).max(13).required('CNIC Required'),
    mobile: Yup.number().positive().required('Mobile is required'),
    email: Yup.string().email().required('Email is required'),
    roleId: Yup.number().required('Role type is required')
})

// Initial Values
const initialFormValues = {
    username: '',
    fullName: '',
    cnic: '',
    mobile: '',
    email: '',
    roleId: ''
}

const initialFormData: any = {
    user: {},
    isUserUpdate: false,
    values: initialFormValues
}

function Users() {
    // @States
    const [users, setUsers] = useState<any[]>([])
    const [roles, setRoles] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [showForm, setShowForm] = useState<boolean>(false)
    const [formData, setFormData] = useState<any>(initialFormData)

    // @Effects
    useEffect(() => {
        PasswordMeterComponent.bootstrap()
        getUserList()
        getRoleList()
    }, []);


    // API Calling
    const getUserList = async () => {
        const response = await getUsers()
        setUsers(response.data.content)
    }

    const getRoleList = async () => {
        const response = await getRoles()
        setRoles(response.data.content)
    }

    const handleSubmit = async (data: any) => {
        setLoading(true)
        let userId = 0
        try {
            if (formData.isUserUpdate) {
                userId = formData.user.id
            }
            let postdata: any = {
                id: userId,
                fullName: data.fullName,
                cnic: data.cnic,
                mobile: data.mobile,
                roleId: data.roleId
            }

            if (formData.isUserUpdate) {
                postdata.username = formData.user.username
                await updateUser(postdata)
            } else {
                postdata.password = data.password
                postdata.username = data.username
                postdata.email = data.email
                await saveUser(postdata)
            }
            setLoading(false)
            getUserList()
            cancelRequest()

        } catch (error) {
            console.error(error)
            setLoading(false)
        }
    }

    const updateStatus = async (id: any, status: any) => {
        const postData = {
            id: id,
            activated: status
        }
        const { data } = await updateUserStatus(postData)
        getUserList()
    }


    // Component Methods
    const updateValues = (row: any) => {
        const _formData = formData;
        _formData.user = row;
        _formData.isUserUpdate = true
        _formData.values = {
            username: row.username,
            fullName: row.fullName,
            cnic: row.cnic,
            mobile: row.mobile,
            email: row.email,
            roleId: row.role.id
        }
        setFormData(_formData)
        setTimeout(() => setShowForm(true), 500)
    }

    const addNewUser = () => {
        setFormData(initialFormData)
        setTimeout(() => setShowForm(true), 500)
    }

    const cancelRequest = () => {
        setFormData(initialFormData)
        setShowForm(false)
    }


    // Prepare UI Users List 
    var rows = users && users.length > 0 && users.map((row: any, index: any) => {
        return <tr key={index}>
            <td>{row.id}</td>
            <td>{row.fullName}</td>
            <td>{row.username}</td>
            <td>{row.mobile}</td>
            <td>{row.cnic}</td>
            <td>{row.email}</td>
            <td>{row.role.name}</td>
            <td className='text-center'>
                <button className={row.active ? 'btn btn-sm btn-success' : 'btn btn-sm btn-danger'} onClick={async () => { await updateStatus(row.id, !row.active) }}>{row.active ? 'Active' : 'Inactive'}</button>
            </td>
            <td className='text-center'>
                <button className='btn btn-sm btn-info ml-3' onClick={() => updateValues(row)}>Edit</button>
            </td>
        </tr>
    })

    return (
        <div className="dashboard-middle-content">
            <h3>Users</h3>
            <div className="col-md-12">
                <div className="white-bg">
                    <div className="float-right">
                        {!showForm && (<button className="btn btn-sm btn-info mb-3" onClick={addNewUser}>Add User</button>)}
                    </div>
                    {showForm && (<div data-aos="fade-up" data-aos-easing="ease-out-cubic" data-aos-duration="1000" style={{ backgroundColor: 'white', padding: '20px' }}>
                        <Formik
                            initialValues={formData.values}
                            validationSchema={formData.isUserUpdate ? userUpdateScheme : userCreateScheme}
                            onSubmit={handleSubmit}
                            enableReinitialize
                        >
                            {({ errors, touched, resetForm }) => (
                                <Form>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <div><label className="labelName">Username</label></div>
                                            <Field
                                                className={
                                                    'form-control w-100' +
                                                    (errors.username && touched.username ? ' is-invalid' : '')
                                                }
                                                type="text"
                                                id="username"
                                                name="username"
                                                disabled={formData.isRoleUpdate}
                                                autoComplete='off' />
                                            <ErrorMessage
                                                name="username"
                                                component="div"
                                                className="invalid-feedback"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div><label className="labelName">Email</label></div>
                                            <Field
                                                className={
                                                    'form-control w-100' +
                                                    (errors.email && touched.email ? ' is-invalid' : '')
                                                }
                                                type="text"
                                                id="email"
                                                name="email"
                                                disabled={formData.isRoleUpdate}
                                                autoComplete='off' />
                                            <ErrorMessage
                                                name="email"
                                                component="div"
                                                className="invalid-feedback"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div><label className="labelName">Full Name</label></div>
                                            <Field
                                                className={
                                                    'form-control w-100' +
                                                    (errors.fullName && touched.fullName ? ' is-invalid' : '')
                                                }
                                                type="text"
                                                id="fullName"
                                                name="fullName"
                                                autoComplete='off' />
                                            <ErrorMessage
                                                name="fullName"
                                                component="div"
                                                className="invalid-feedback"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div><label className="labelName">CNIC</label></div>
                                            <Field
                                                className={
                                                    'form-control w-100' +
                                                    (errors.cnic && touched.cnic ? ' is-invalid' : '')
                                                }
                                                type="text"
                                                id="cnic"
                                                name="cnic"
                                                autoComplete='off' />
                                            <ErrorMessage
                                                name="cnic"
                                                component="div"
                                                className="invalid-feedback"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div><label className="labelName">Mobile</label></div>
                                            <Field
                                                className={
                                                    'form-control w-100' +
                                                    (errors.mobile && touched.mobile ? ' is-invalid' : '')
                                                }
                                                type="text"
                                                id="mobile"
                                                name="mobile"
                                                autoComplete='off' />
                                            <ErrorMessage
                                                name="mobile"
                                                component="div"
                                                className="invalid-feedback"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div><label className="labelName">Role</label></div>
                                            <Field
                                                className={
                                                    'form-control' +
                                                    (errors.roleId && touched.roleId ? ' is-invalid' : '')
                                                }
                                                as="select" id="roleId" name="roleId">
                                                <option value="">Select Role</option>
                                                {
                                                    roles.map((role: any) => role.roleType && (<option key={role.id} value={role.id}>{role.roleType}</option>))
                                                }
                                            </Field>
                                            <ErrorMessage
                                                name="roleId"
                                                component="div"
                                                className="invalid-feedback"
                                            />
                                        </div>
                                        {!formData.isUserUpdate && (
                                            <>
                                                <div className="col-md-6 mb-3">
                                                    <div><label className="labelName">Password</label></div>
                                                    <Field
                                                        className={
                                                            'form-control w-100' +
                                                            (errors.password && touched.password ? ' is-invalid' : '')
                                                        }
                                                        type="password"
                                                        id="password"
                                                        name="password"
                                                        autoComplete='off' />
                                                    <ErrorMessage
                                                        name="password"
                                                        component="div"
                                                        className="invalid-feedback"
                                                    />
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
                                                    <div className='text-muted'>
                                                        Use 8 or more characters with a mix of letters, numbers & symbols.
                                                    </div>
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <div><label className="labelName">Confirm Password</label></div>
                                                    <Field
                                                        className={
                                                            'form-control w-100' +
                                                            (errors.confirmPassword && touched.confirmPassword ? ' is-invalid' : '')
                                                        }
                                                        type="password"
                                                        id="confirmPassword"
                                                        name="confirmPassword"
                                                        autoComplete='off' />
                                                    <ErrorMessage
                                                        name="confirmPassword"
                                                        component="div"
                                                        className="invalid-feedback"
                                                    />
                                                </div>
                                            </>
                                        )}
                                        <div className="clearfix"></div>
                                        <div className="col-md-6"></div>
                                        <div className="col-md-6">
                                            <div className="float-right mt-4">
                                                <button
                                                    type='submit'
                                                    id='sign_in_submit'
                                                    className='btn btn-sm btn-info'
                                                >
                                                    {!loading && <span className='indicator-label'>{ formData.isUserUpdate ? 'Update' : 'Save' }</span>}
                                                    {loading && (
                                                        <span className='indicator-progress' style={{ display: 'block' }}>
                                                            Please wait...
                                                            <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                                                        </span>
                                                    )}
                                                </button>
                                                <button className='btn btn-sm btn-danger ml-4' type='button' onClick={cancelRequest}>Cancel</button>
                                            </div>
                                        </div>
                                    </div>
                                </Form>
                            )}
                        </Formik>

                    </div>)}
                </div>
            </div>
            {!showForm && (
                <div className='mt-5 table-responsive' data-aos="fade-down" data-aos-easing="ease-out-cubic" data-aos-duration="1500" style={{ margin: '20px' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Full Name</th>
                                <th>Username</th>
                                <th>Mobile</th>
                                <th>CNIC</th>
                                <th>Email</th>
                                <th>Role Type</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default Users