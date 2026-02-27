import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

function withRouter(Component) {
  	function ComponentWithRouterProp(props) {
    	let location = useLocation();
    	let navigate = useNavigate();
    	let [searchParams] = useSearchParams();
    	return (
      		<Component
        		{...props}
        		location={location}
        		searchParams={searchParams}
        		navigate={navigate}
      		/>
    	);
  	}

	
  	return ComponentWithRouterProp;
}

export default withRouter;