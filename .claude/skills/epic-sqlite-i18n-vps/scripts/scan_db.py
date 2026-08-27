import os
import sqlite3

def analyze_dbs():
    # Имя файла для отчета
    report_file = "db_report.txt"
    current_dir = os.getcwd()
    
    # Находим все .db файлы
    files = [f for f in os.listdir(current_dir) if os.path.isfile(os.path.join(current_dir, f))]
    db_files = [f for f in files if f.lower().endswith('.db')]

    # Открываем файл отчета на запись (encoding='utf-8' важен для кириллицы)
    with open(report_file, "w", encoding="utf-8") as f_out:
        
        # Вспомогательная функция: пишет и в консоль, и в файл
        def log(text):
            print(text)
            f_out.write(text + "\n")

        if not db_files:
            log("Файлы .db не найдены в текущей директории.")
            return

        log(f"Найдено баз данных: {len(db_files)}")
        log(f"Результат будет сохранен в: {report_file}\n")

        for db_file in db_files:
            log("="*60)
            log(f"ФАЙЛ БАЗЫ ДАННЫХ: {db_file}")
            log("="*60)

            db_path = os.path.join(current_dir, db_file)
            
            try:
                # Подключаемся к БД
                # Режим uri=True и mode=ro (read-only) для безопасности, но работает и без них
                conn = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)
                cursor = conn.cursor()

                # Получаем список таблиц
                cursor.execute("SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'")
                tables = cursor.fetchall()

                if not tables:
                    log("  [В базе нет пользовательских таблиц]")

                for table_name, table_schema in tables:
                    log(f"\n  >>> ТАБЛИЦА: {table_name}")
                    log(f"  --- CREATE SCHEMA ---")
                    # Убираем лишние переносы строк в схеме для красоты
                    clean_schema = table_schema.strip() if table_schema else "Нет схемы"
                    log(f"  {clean_schema}")
                    
                    log(f"  --- ПЕРВЫЕ 5 СТРОК ---")

                    try:
                        # Получаем данные
                        cursor.execute(f'SELECT * FROM "{table_name}" LIMIT 5')
                        
                        # Получаем заголовки колонок
                        if cursor.description:
                            col_names = [desc[0] for desc in cursor.description]
                            log(f"  COLUMNS: {col_names}")
                        
                        rows = cursor.fetchall()
                        if rows:
                            for i, row in enumerate(rows, 1):
                                log(f"  Row {i}: {row}")
                        else:
                            log("  [Таблица пуста]")

                    except sqlite3.Error as e:
                        log(f"  ОШИБКА чтении таблицы {table_name}: {e}")

                conn.close()

            except sqlite3.Error as e:
                log(f"НЕ УДАЛОСЬ ОТКРЫТЬ ФАЙЛ: {e}")
            
            log("\n") # Пустая строка между файлами

    print(f"\nГотово! Полный отчет сохранен в файле: {report_file}")

if __name__ == "__main__":
    analyze_dbs()
    input("Нажмите Enter, чтобы выйти...")