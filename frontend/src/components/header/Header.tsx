import LoginForm from "./loginform/Loginform";

function Header() {
    

    return(
        <header className="header">
            <img src="./logo.png" alt="logo" />
                <LoginForm />
        </header>
    );
}

export default Header;