// Работа с Json
class JsonExporter {
    static exportToFile(readers, filename = 'readers.json') {
        const data = readers.map(r => ({
            id: r.id,
            fio: r.fio,
            phone: r.phone,
            email: r.email,
            address: r.address,
            registrationDate: r.registrationDate
        }));

        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();

        URL.revokeObjectURL(url);
    }

    static importFromFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    if (!Array.isArray(data)) {
                        throw new Error('JSON должен содержать массив');
                    }
                    resolve(data);
                } catch (error) {
                    reject(new Error('Ошибка парсинга JSON: ' + error.message));
                }
            };

            reader.onerror = () => reject(new Error('Ошибка чтения файла'));
            reader.readAsText(file);
        });
    }
}