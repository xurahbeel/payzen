import React from 'react'
import { Outlet, Link, useLocation } from "react-router-dom";
import { motion } from 'framer-motion'
import '../../assets/css/dashboard.css'
import { useAuth } from '../modules/auth/core/Auth';
// import axios from 'axios';
// import { setupAxios } from '../modules/auth/core/AuthHelpers';

// setupAxios(axios)

export default function AppLayout() {
  const { auth, logout} = useAuth()
    const pageTitle = 'Page Title';
    const { pathname } = useLocation();
    const pageVariants = {
            initial: {
                opacity: 0
            },
            in: {
                opacity: 1
            },
            out: {
                opacity: 0
            }
        };

    const pageTransition = {
        type: 'tween',
        ease: 'linear',
        duration: 0.5
    }; 
  return (
        <div style={{background: '#f4f4f4'}}>
            <div className="wrapper">

                <div className="sidebar-wrapper">
                    <div className="sidebar-heading clearfix">
                        <div>
                            <img src="../../images/Logo.png" alt="logo" className="img-responsive" />
                        </div>
                    </div>
                    <div className="list-group-flush">
                        <Link className="list-group-item-action-main" to="/dashboard" v-if="showOnlyDashboard()"> Dashboard</Link>
                        

                        <div data-toggle="collapse" data-target="#demo3" className="list-group-item-action-main cp"> Utilities <i data-aos="fade-right" data-aos-duration="2000" className="fa fa-angle-down" aria-hidden="true"></i></div>
                        <div id="demo3" className="collapse left-bar-main-collapse">
                            <Link className="left-bar-submenu" to="/app/generate-psids">Generate Psids</Link>
                            <Link className="left-bar-submenu" to="/app/psid-list">Generated Psid List</Link>
                            <Link className="left-bar-submenu" to="/app/registered-requests">Registered Requests</Link>
                            <Link className="left-bar-submenu" to="/app/compnay-services">Company Services</Link>
                        </div>
                        <div data-toggle="collapse" data-target="#report" className="list-group-item-action-main cp"> Report <i data-aos="fade-right" data-aos-duration="2000" className="fa fa-angle-down" aria-hidden="true"></i></div>
                        <div id="report" className="collapse left-bar-main-collapse">
                            <Link className="left-bar-submenu" to="/app/payment-transaction">Payment Transactions</Link>
                        </div>
                        <div data-toggle="collapse" data-target="#usermanagement" className="list-group-item-action-main cp"> User Management <i data-aos="fade-right" data-aos-duration="2000" className="fa fa-angle-down" aria-hidden="true"></i></div>
                        <div id="usermanagement" className="collapse left-bar-main-collapse">
                            <Link className="left-bar-submenu" to="/app/users">Users</Link>
                            <Link className="left-bar-submenu" to="/app/permissions">Permissions</Link>
                            <Link className="left-bar-submenu" to="/app/interfaces">Interfaces</Link>
                            <Link className="left-bar-submenu" to="/app/roles">Roles</Link>
                        </div>
                    </div>
                </div>
                <div className="page-content-wrapper">

                    <nav className="navbar navbar-expand-lg navbar-light nav-bg dashboard-fixed-top">
                        <div data-aos="fade-right" data-aos-duration="2000" className="trapezoid" id="menu-toggle"><i className="fa fa-bars" aria-hidden="true"></i></div>
                        <div data-aos="fade-left" data-aos-duration="2000" className="dashboard-header">{pageTitle} </div>
                        <div className="navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav nav-responsive">
                                <li className="nav-item dropdown">
                                    <div data-aos="fade-right" data-aos-duration="2000" className="nav-link dropdown-toggle cp" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        Welcome {auth?.fullName}
                                        <i className="fa fa-user" aria-hidden="true"></i>
                                    </div>
                                    <div className="dropdown-menu dropdown-menu-right" aria-labelledby="navbarDropdown">
                                        <span onClick={logout} className="list-group-item-action-main">Logout</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </nav>
                    <motion.div
                        key={pathname}
                        initial="initial"
                        animate="in"
                        variants={pageVariants}
                        transition={pageTransition}
                    >
                        <Outlet />
                    </motion.div>
                    <div className="pitb-footer">Powered By Punjab Information Technology Board @{ new Date().getFullYear() }</div>
                </div>
            </div>
        </div>
    )
}
