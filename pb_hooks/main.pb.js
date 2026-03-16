/// <reference path="../pb_data/types.d.ts" />

routerAdd("GET", "/api/v1/count", c => {
    const record = $app.dao().findFirstRecordByData("view_count", "name", "qr");

    record.set("count", Number(record.get("count") + 1));

    $app.dao().saveRecord(record);

    return c.json(200, {
        record
    })

}, $apis.activityLogger($app));

routerAdd("GET", "/api/hashtag/:tag", c => {
    const tag = c.pathParam("tag");

    const res = $http.send({
        url: "https://www.instagram.com/explore/tags/" + tag,
        method: "GET"
    })

    return c.json(200, res);
});

routerAdd("GET", "/api/find-article/:slug", c => {
    const slug = c.pathParam("slug");
    const locale = c.request().header.get("X-Locale");
    let record;

    try {
        record = $app.dao().findRecordByUid(`posts`, slug, `slug`)
    } catch {
        record = $app.dao().findRecordByUid(`pages`, slug, `slug`)
    } finally {
        $apis.enrichRecord(c, $app.dao(), record);
    }

    let localeLinks = record.get("localeLinks");

    if (locale && localeLinks.length) {
        if (record.get("locale") !== locale) {
            const inverseId = localeLinks.find((item) => item.locale === locale)?.inverseId;
            const collectionName = record.collection().name;

            record = $app.dao().findRecordById(collectionName, inverseId);
            
        }
    }

    if (record.collection().name === "posts") {
        $apis.enrichRecord(c, $app.dao(), record, 'categories','tags');
    }

    const result = record.publicExport();
    const slugLocaleMap = {};

    result.$type = record.collection().name;
    result.localeLinks = result.localeLinks?.forEach((item) => {
        const localeRecord = $app.dao().findRecordById(result.$type, item.inverseId)

        slugLocaleMap[item.locale] = `https://visithcmc.vn/${localeRecord.get("locale")}/tin-tuc/${localeRecord.get("slug")}`;
    }, []);

    return c.json(200, {
        result,
        slugLocaleMap
    })
    
}, $apis.activityLogger($app));