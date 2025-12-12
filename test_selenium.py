from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
import time

# 1. Abrir el navegador
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))

try:
    # 2. Navegar a la página principal
    driver.get("http://localhost:5173/sensor-create")
    time.sleep(2)  # Espera breve para cargar

    # 3. Verificar que un elemento existe (ejemplo: un título <h1>)
    titulo = driver.find_element(By.TAG_NAME, "h1")
    print("Elemento encontrado:", titulo.text)

    # 4. Capturar pantalla
    driver.save_screenshot("captura_sensor.png")
    print("Captura guardada como captura_sensor.png")

finally:
    # Cerrar navegador
    time.sleep(1)
    driver.quit()
