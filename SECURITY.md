# Política de seguridad

Web estática (Astro) publicada en GitHub Pages: no tiene servidor, base de datos, formularios ni cuentas de usuario, y no recoge datos de salud.

## Medidas
- **Content-Security-Policy** en cada página: solo se ejecutan los scripts propios con su hash. El único contenido externo permitido es el mapa incrustado (Google Maps / OpenStreetMap).
- Sin cookies propias ni analítica. Fuentes autoalojadas.
- Enlaces externos con `rel="noopener noreferrer"`.
- Acciones de GitHub fijadas por SHA, token de solo lectura y despliegue manual.
- Secretos: gitleaks en un hook local (`pre-commit install`) y en CI. Las claves de servicios externos irían en variables de entorno, nunca en el repo (`.env` está en `.gitignore`).

## Informar de una vulnerabilidad
No abras un issue público. Infórmalo en privado: **Security → Report a vulnerability**
(<https://github.com/SPROMbash/claudia-navarro/security/advisories/new>). Responderé en 7 días.
