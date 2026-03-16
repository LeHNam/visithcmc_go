/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("y8qrk94bvp35367")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "mevo6lio",
    "name": "instruction_title",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "qqwr2bwh",
    "name": "instruction_content",
    "type": "editor",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "convertUrls": false,
      "variables": null
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "zyvot88h",
    "name": "instruction_items",
    "type": "json",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "useRepeated": true,
      "fields": [
        {
          "name": "name",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "description",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "icon",
          "type": "media",
          "options": "",
          "relationId": "",
          "relationKey": ""
        }
      ],
      "limit": 0,
      "maxSize": 2000000,
      "useTable": false,
      "defaultFields": ""
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "nlkygpzz",
    "name": "instruction_image",
    "type": "media",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "allowDuplicate": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("y8qrk94bvp35367")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "mevo6lio",
    "name": "intruction_title",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "qqwr2bwh",
    "name": "intruction_content",
    "type": "editor",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "convertUrls": false,
      "variables": null
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "zyvot88h",
    "name": "intruction_items",
    "type": "json",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "useRepeated": true,
      "fields": [
        {
          "name": "name",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "description",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "icon",
          "type": "media",
          "options": "",
          "relationId": "",
          "relationKey": ""
        }
      ],
      "limit": 0,
      "maxSize": 2000000,
      "useTable": false,
      "defaultFields": ""
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "nlkygpzz",
    "name": "intruction_image",
    "type": "media",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "allowDuplicate": false
    }
  }))

  return dao.saveCollection(collection)
})
