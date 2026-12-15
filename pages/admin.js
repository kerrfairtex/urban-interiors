import { Flex, Tab, TabList, TabPanel, TabPanels, Tabs, Text, useBreakpointValue } from "@chakra-ui/react";
import AdminProducts from "../components/admin/AdminProducts"
import Dashboard from "../components/admin/Dashboard"
import AdminCategories from "../components/admin/AdminCategories"
import AdminGallery from "../components/admin/AdminGallery"
import AdminSettings from "../components/admin/AdminSettings"
import AdminContent from "../components/admin/AdminContent"
import AdminAboutPhotos from "../components/admin/AdminAboutPhotos"
import AdminBulk from "../components/admin/AdminBulk"
import AdminCustomers from "../components/admin/AdminCustomers"

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.min.css'
import Meta from "../components/meta/Meta";
import ViewOrders from "../components/admin/ViewOrders";
import ViewInquiries from "../components/admin/ViewInquiries";
import AdminLogin, { AdminSessionPending, NoAdminAccess } from "../components/admin/AdminLogin";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const Admin = () => {
	const profile = useSelector((state) => state.session.profile)
	const isAdmin = !profile.isEmpty && profile.isAdmin
	const TABS = ['dashboard', 'products', 'categories', 'gallery', 'orders', 'customers', 'inquiries', 'bulk', 'settings']
	const [tab, setTab] = useState(0)
	// Wide screens: tabs share the row. Narrower: natural widths, and the row scrolls sideways.
	const fitted = useBreakpointValue({ base: false, xl: true })
	// The server always renders "checking", but the browser may already hold a saved session.
	// Render "checking" first here too, so the page matches the server's HTML, then switch.
	const [mounted, setMounted] = useState(false)
	useEffect(() => setMounted(true), [])

	// Signed out: the admin sign-in (no sign-up). Signed-in customers: "Admins only".
	// The API also rejects non-admins; this just keeps the page hidden from them.
	if (!mounted || !profile.isLoaded) return <AdminSessionPending failed={mounted && !!profile.checkFailed} />
	if (profile.isEmpty) return <AdminLogin />
	if (!isAdmin) return <NoAdminAccess email={profile.email} />

	return (
		<Flex
			width={'full'}
			minHeight={'60vh'}
			paddingX={{ base: 4, lg: 12 }}
			paddingY={8}
			flexDirection={'column'}>
			<Meta title={'Admin | Ka Elton Furniture'}/>
			<ToastContainer />

			<Text
				fontWeight={'bold'}
				fontSize={'xl'}
				textColor={'text.primary'}
				mb={3}>
				Admin
			</Text>

			<Tabs variant='enclosed' isFitted={!!fitted} index={tab} onChange={setTab} isLazy lazyBehavior='keepMounted'>
				<TabList overflowX={'auto'} overflowY={'hidden'} whiteSpace={'nowrap'} sx={{ scrollbarWidth: 'thin' }}>
					<Tab>Dashboard</Tab>
					<Tab>Products</Tab>
					<Tab>Categories</Tab>
					<Tab>Gallery</Tab>
					<Tab>Orders</Tab>
					<Tab>Customers</Tab>
					<Tab>Inquiries</Tab>
					<Tab>Bulk quotes</Tab>
					<Tab>Settings</Tab>
				</TabList>
				<TabPanels>
					<TabPanel>
						<Dashboard active={tab === 0} onOpenTab={(name) => setTab(TABS.indexOf(name))} />
					</TabPanel>
					<TabPanel>
						<AdminProducts />
					</TabPanel>
					<TabPanel>
						<AdminCategories />
					</TabPanel>
					<TabPanel>
						<AdminGallery />
					</TabPanel>
					<TabPanel>
						<ViewOrders />
					</TabPanel>
					<TabPanel>
						<AdminCustomers />
					</TabPanel>
					<TabPanel>
						<ViewInquiries />
					</TabPanel>
					<TabPanel>
						<AdminBulk />
					</TabPanel>
					<TabPanel>
						<AdminSettings />
						<AdminContent />
						<AdminAboutPhotos />
					</TabPanel>
				</TabPanels>
			</Tabs>

		</Flex>
	)
}

export default Admin
