function LoginForm() {
    return (
    <form action="submit">
                <input type="email" name="email" id="email" placeholder="Adresse E-mail"/> 
                <input type="text" name="password" id="password" placeholder="Mot de Passe"/> <button type="submit">OK</button>
            </form>
    );
}

export default LoginForm;