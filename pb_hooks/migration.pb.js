/// <reference path="../pb_data/types.d.ts" />

routerAdd("GET", "/api/migration", c => {


    return;

    const collection = $app.dao().findCollectionByNameOrId("categories_tree");

    const maps = {};

    function insert(cate, data, locale = "vi", inverseId = "", inverseLocale = "") {
        const record = new Record(collection)

        const form = new RecordUpsertForm($app, record);

        form.setLocale(locale, inverseId, inverseLocale);
        form.loadData({
            name: cate.name,
            slug: cate.slug,
            image: cate.get_media ? `https://old.visithcmc.vn/uploads/${cate.get_media.file_path}` : "",
            parent: cate.parent || ""
        });

        form.submit();

        maps[cate.id] = record.get("id");

        const childs = data.filter(item => item.parent_id === cate.id);

        if (childs.length > 0) {
            childs.forEach(child => {
                insert({
                    ...child,
                    parent: record.get("id"),
                }, data);
            })
        }

        if (cate.translations?.length) {
            cate.translations.forEach(item => {
                insert({
                    ...cate,
                    name: item.name,
                    slug: cate.slug + "_" + item.locale,
                    id: `${cate.id}_${item.locale}`,
                    translations: [],
                }, data, item.locale, record.get("id"), locale);
            })
        }

        return {
            form, record
        }
    }

    const res = $http.send({
        url: "https://visithcmc.vn/news/api/cate",
        method: "GET",
    });

    res.json.data.filter(item => !item.parent_id).forEach(cate => {
        
        insert(cate, res.json.data);

    })

    return c.json(200, {
        OK: true,
        maps,
    })
});

routerAdd("GET", "/api/post-mig", c => {

    return;
    const page = c.queryParam("page");
    const collection = $app.dao().findCollectionByNameOrId("posts");

    const cates = {"10":"85j002ca3hlaewj","10_en":"itt0l946fszr6p4","11":"498nkc24s2zix9i","11_en":"lfkp9nwtrdha3l1","12":"rz5dm0546u7ma9w","12_en":"ojdehmw7c7o6ymr","13":"9q7owgps8nj3jjh","13_en":"ez36h93ajqabi2i","14":"jtiuxj7asbc5txp","14_en":"vb9hg12opnctqj0","15":"zpjwqqjgkhoj1ox","15_en":"tib3v3efxrjdxky","16":"sz7cya1f7g4hagv","16_en":"y85e9z0s8w850og","17":"7n927f7y4njn33o","17_en":"mozsswvj3wwnev0","18":"rxdwzlxfmxuob5n","18_en":"is3zgtmg01iihkf","19":"vp0mb12nupx6mf5","19_en":"a492c1f915dvzwj","20":"cdk6w61mfelr3k2","20_en":"svjt1uazyr85x2r","22":"zcoouuc2kzak4hv","23":"32c6js96s9mdig7","24":"7rskjwi6062yimj","24_en":"6h1tvoqkrqmn56f","7":"7rsnp4esftsbquj","7_en":"moq9vw15gew9ma6","8":"58i0j028v2mshfs","8_en":"8u8ik4m7r5yuq2l","9":"9staa3od8dd21fg","9_en":"9kq34ri1bas9a7i"};

    function insert(cate, data, locale = "vi", inverseId = "", inverseLocale = "") {
        const record = new Record(collection)

        const form = new RecordUpsertForm($app, record);

        const category = String(locale === "vi" ? cate.cat_id : `${cate.cat_id}_${locale}`);

        form.setLocale(locale, inverseId, inverseLocale);
        form.loadData({
            name: cate.title,
            description: cate.des,
            slug: cate.slug,
            image: cate.get_media ? `https://old.visithcmc.vn/uploads/${cate.get_media.file_path}` : "https://n.visithcmc.vn/api/original/media/2b4524cfab1463ab402c628031c16a17.jpg",
            content: cate.content[0].content0 || "no-content",
            categories: [cates[category] || "7rsnp4esftsbquj"],
            publish: true,
        });

        form.submit();

        if (cate.translations?.length) {
            cate.translations.forEach(item => {
                insert({
                    ...cate,
                    ...item,
                    slug: cate.slug + "_" + item.locale,
                    id: "__",
                    translations: [],
                }, data, item.locale, record.get("id"), locale);
            })
        }

        return {
            form, record
        }
    }

    const res = $http.send({
        url: "https://visithcmc.vn/news/api/all?page=" + (page || 1),
        method: "GET",
    });

    res.json.data.forEach(cate => {
        
        insert(cate, res.json.data);

    })

    return c.json(200, {
        OK: true,
    })
});