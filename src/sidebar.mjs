export const wiki = [
  {
    "slug": "wiki",
    "label": "Index",
    "translations": {
      "zh-CN": "概述"
    }
  },
  {
    "label": "Cleanroom for Players",
    "collapsed": false,
    "items": [
      {
        "label": "End User Guide",
        "translations": {
          "zh-CN": "用户指南"
        },
        "collapsed": false,
        "items": [
          {
            "slug": "wiki/end-user-guide",
            "label": "Index"
          },
          {
            "slug": "wiki/end-user-guide/introduction",
            "label": "Introduction",
            "translations": {
              "zh-CN": "引言"
            }
          },
          {
            "label": "How to Install",
            "translations": {
              "zh-CN": "安装教程"
            },
            "collapsed": true,
            "items": [
              {
                "slug": "wiki/end-user-guide/installation/install-client",
                "label": "Client",
                "translations": {
                  "zh-CN": "客户端"
                }
              },
              {
                "slug": "wiki/end-user-guide/installation/install-server",
                "label": "Server",
                "translations": {
                  "zh-CN": "服务端"
                }
              }
            ]
          },
          {
            "slug": "wiki/end-user-guide/preparing-your-modpack",
            "label": "Preparing your Modpack",
            "translations": {
              "zh-CN": "整合包迁移指南"
            }
          },
          {
            "slug": "wiki/end-user-guide/args",
            "label": "JVM Arguments",
            "translations": {
              "zh-CN": "JVM 参数"
            }
          },
          {
            "slug": "wiki/end-user-guide/faq",
            "label": "FAQ",
            "translations": {
              "zh-CN": "常见问题"
            }
          }
        ]
      },
      {
        "label": "Modpack Specific Guides",
        "translations": {
          "zh-CN": "整合包专属指南"
        },
        "collapsed": true,
        "items": [
          {
            "autogenerate": {
              "directory": "wiki/modpack-specific"
            }
          }
        ]
      }
    ]
  },
  {
    "label": "Cleanroom for Developers",
    "translations": {
      "zh-CN": "Cleanroom 模组开发"
    },
    "collapsed": false,
    "items": [
      {
        "slug": "wiki/cleanroom-mod-development",
        "label": "Index"
      },
      {
        "label": "CleanMix",
        "collapsed": true,
        "items": [
          {
            "slug": "wiki/cleanroom-mod-development/cleanmix",
            "label": "Mixins in CleanMix 0.12.0"
          },
          {
            "label": "Getting Started",
            "collapsed": true,
            "items": [
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/mixin-config",
                "label": "Mixin Config"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/registering-mixins",
                "label": "Registering Your Mixins"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/conventions",
                "label": "Conventions"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/debugging",
                "label": "Debugging"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/glossary",
                "label": "Glossary"
              }
            ]
          },
          {
            "label": "Writing Mixins",
            "collapsed": true,
            "items": [
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/target-selectors",
                "label": "Target Selectors"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/callback-info",
                "label": "CallbackInfo"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/args",
                "label": "Args"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/local-capture",
                "label": "LocalCapture"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/overriding-parent-methods",
                "label": "Overriding Inherited Methods"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/enum-extensions",
                "label": "Enum Extensions"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/config-plugin",
                "label": "Config Plugin"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/mixin-edits",
                "label": "Editing Foreign Mixins"
              }
            ]
          },
          {
            "label": "Annotations",
            "collapsed": true,
            "items": [
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/annotation",
                "label": "Index"
              },
              {
                "label": "Mixin Classes",
                "collapsed": true,
                "items": [
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixin",
                    "label": "@Mixin"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/pseudo",
                    "label": "@Pseudo"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/debug",
                    "label": "@Debug"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/implements",
                    "label": "@Implements"
                  }
                ]
              },
              {
                "label": "Members",
                "collapsed": true,
                "items": [
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/shadow",
                    "label": "@Shadow"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/overwrite",
                    "label": "@Overwrite"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/unique",
                    "label": "@Unique"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/final",
                    "label": "@Final"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mutable",
                    "label": "@Mutable"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/intrinsic",
                    "label": "@Intrinsic"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/soft-override",
                    "label": "@SoftOverride"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/dynamic",
                    "label": "@Dynamic"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/accessor",
                    "label": "@Accessor"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/invoker",
                    "label": "@Invoker"
                  }
                ]
              },
              {
                "label": "Injectors",
                "collapsed": true,
                "items": [
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/inject",
                    "label": "@Inject"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/redirect",
                    "label": "@Redirect"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/modify-arg",
                    "label": "@ModifyArg"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/modify-args",
                    "label": "@ModifyArgs"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/modify-constant",
                    "label": "@ModifyConstant"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/modify-variable",
                    "label": "@ModifyVariable"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/break",
                    "label": "@Break"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/continue",
                    "label": "@Continue"
                  }
                ]
              },
              {
                "label": "Injector Helpers",
                "collapsed": true,
                "items": [
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/at",
                    "label": "@At"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/slice",
                    "label": "@Slice"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/desc",
                    "label": "@Desc"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/coerce",
                    "label": "@Coerce"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/group",
                    "label": "@Group"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/surrogate",
                    "label": "@Surrogate"
                  }
                ]
              },
              {
                "label": "CleanMix",
                "collapsed": true,
                "items": [
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/compatibility",
                    "label": "@Compatibility"
                  }
                ]
              },
              {
                "label": "MixinExtras",
                "collapsed": true,
                "items": [
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras",
                    "label": "Index"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-operation",
                    "label": "@WrapOperation"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-with-condition",
                    "label": "@WrapWithCondition"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/wrap-method",
                    "label": "@WrapMethod"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-expression-value",
                    "label": "@ModifyExpressionValue"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-receiver",
                    "label": "@ModifyReceiver"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/modify-return-value",
                    "label": "@ModifyReturnValue"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/local",
                    "label": "@Local"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/share",
                    "label": "@Share"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/cancellable",
                    "label": "@Cancellable"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expressions",
                    "label": "@Expression / @Definition"
                  },
                  {
                    "slug": "wiki/cleanroom-mod-development/cleanmix/annotation/mixinextras/expression-language",
                    "label": "Expression Language"
                  }
                ]
              }
            ]
          },
          {
            "label": "Technical reference",
            "collapsed": true,
            "items": [
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/injector-order",
                "label": "Injector Order"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/mixin-environment",
                "label": "MixinEnvironment"
              },
              {
                "slug": "wiki/cleanroom-mod-development/cleanmix/platform-integration",
                "label": "Platform Integration"
              }
            ]
          }
        ]
      },
      {
        "label": "Render",
        "translations": {
          "zh-CN": "渲染"
        },
        "collapsed": true,
        "items": [
          {
            "slug": "wiki/cleanroom-mod-development/render/colouring-blocks-and-items",
            "label": "Colouring Blocks and Items",
            "translations": {
              "zh-CN": "为方块与物品上色"
            }
          },
          {
            "slug": "wiki/cleanroom-mod-development/render/render-documentation",
            "label": "Render Documentation"
          }
        ]
      },
      {
        "slug": "wiki/cleanroom-mod-development/behaviour",
        "label": "Behaviour",
        "translations": {
          "zh-CN": "行为"
        }
      },
      {
        "slug": "wiki/cleanroom-mod-development/debugging",
        "label": "Debugging",
        "translations": {
          "zh-CN": "调试"
        }
      },
      {
        "slug": "wiki/cleanroom-mod-development/event",
        "label": "Event",
        "translations": {
          "zh-CN": "事件"
        }
      },
      {
        "slug": "wiki/cleanroom-mod-development/game-object",
        "label": "Game Object",
        "translations": {
          "zh-CN": "游戏对象"
        }
      },
      {
        "slug": "wiki/cleanroom-mod-development/sidedness",
        "label": "Sidedness",
        "translations": {
          "zh-CN": "游戏端"
        }
      }
    ]
  }
];

export const groovyScript = [
  {
    "slug": "groovy-script",
    "label": "Overview",
    "translations": {
      "zh-CN": "概述"
    }
  },
  {
    "label": "Getting Started",
    "collapsed": true,
    "items": [
      {
        "slug": "groovy-script/getting_started",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "groovy-script/getting_started/reloading"
      },
      {
        "slug": "groovy-script/getting_started/run_config"
      },
      {
        "slug": "groovy-script/getting_started/groovy_log"
      },
      {
        "slug": "groovy-script/getting_started/preprocessors"
      },
      {
        "slug": "groovy-script/getting_started/builder"
      },
      {
        "slug": "groovy-script/getting_started/classes"
      },
      {
        "slug": "groovy-script/getting_started/groovy_modifications"
      },
      {
        "slug": "groovy-script/getting_started/object_mappers"
      },
      {
        "slug": "groovy-script/getting_started/object_stream"
      },
      {
        "slug": "groovy-script/getting_started/editors"
      },
      {
        "slug": "groovy-script/getting_started/external_compat"
      }
    ]
  },
  {
    "label": "Groovy",
    "collapsed": true,
    "items": [
      {
        "slug": "groovy-script/groovy",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "groovy-script/groovy/basics"
      },
      {
        "slug": "groovy-script/groovy/operators"
      },
      {
        "slug": "groovy-script/groovy/keywords"
      },
      {
        "slug": "groovy-script/groovy/numbers"
      },
      {
        "slug": "groovy-script/groovy/strings"
      },
      {
        "slug": "groovy-script/groovy/lists"
      },
      {
        "slug": "groovy-script/groovy/maps"
      },
      {
        "slug": "groovy-script/groovy/closure"
      },
      {
        "slug": "groovy-script/groovy/loops"
      },
      {
        "slug": "groovy-script/groovy/differences_from_java"
      }
    ]
  },
  {
    "label": "Minecraft",
    "collapsed": true,
    "items": [
      {
        "slug": "groovy-script/minecraft",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "groovy-script/minecraft/vanilla_object_mappers"
      },
      {
        "slug": "groovy-script/minecraft/resource_location"
      },
      {
        "slug": "groovy-script/minecraft/keybindings"
      },
      {
        "label": "IIngredient",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/minecraft/iingredient",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/minecraft/iingredient/item"
          }
        ]
      },
      {
        "label": "Commands",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/minecraft/commands",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/minecraft/commands/info"
          }
        ]
      },
      {
        "label": "Events",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/minecraft/events",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/minecraft/events/advancement_event"
          },
          {
            "slug": "groovy-script/minecraft/events/animal_tame_event"
          },
          {
            "slug": "groovy-script/minecraft/events/anvil_repair_event"
          },
          {
            "slug": "groovy-script/minecraft/events/anvil_update_event"
          },
          {
            "slug": "groovy-script/minecraft/events/arrow_loose_event"
          },
          {
            "slug": "groovy-script/minecraft/events/arrow_nock_event"
          },
          {
            "slug": "groovy-script/minecraft/events/attach_capabilities_event"
          },
          {
            "slug": "groovy-script/minecraft/events/attack_entity_event"
          },
          {
            "slug": "groovy-script/minecraft/events/baby_entity_spawn_event"
          },
          {
            "label": "Biome Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/biome_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/biome_event/biome_color"
              },
              {
                "slug": "groovy-script/minecraft/events/biome_event/create_decorator"
              },
              {
                "slug": "groovy-script/minecraft/events/biome_event/get_foliage_color"
              },
              {
                "slug": "groovy-script/minecraft/events/biome_event/get_grass_color"
              },
              {
                "slug": "groovy-script/minecraft/events/biome_event/get_village_block_i_d"
              },
              {
                "slug": "groovy-script/minecraft/events/biome_event/get_water_color"
              }
            ]
          },
          {
            "label": "Block Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/block_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/break_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/create_fluid_source_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/crop_grow_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/entity_multi_place_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/entity_place_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/farmland_trample_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/fluid_place_block_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/harvest_drops_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/multi_place_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/neighbor_notify_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/place_event"
              },
              {
                "slug": "groovy-script/minecraft/events/block_event/portal_spawn_event"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/bonemeal_event"
          },
          {
            "label": "Chunk Data Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/chunk_data_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/chunk_data_event/load"
              },
              {
                "slug": "groovy-script/minecraft/events/chunk_data_event/save"
              }
            ]
          },
          {
            "label": "Chunk Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/chunk_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/chunk_event/load"
              },
              {
                "slug": "groovy-script/minecraft/events/chunk_event/unload"
              }
            ]
          },
          {
            "label": "Chunk Generator Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/chunk_generator_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/chunk_generator_event/init_noise_field"
              },
              {
                "slug": "groovy-script/minecraft/events/chunk_generator_event/replace_biome_blocks"
              }
            ]
          },
          {
            "label": "Chunk Watch Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/chunk_watch_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/chunk_watch_event/un_watch"
              },
              {
                "slug": "groovy-script/minecraft/events/chunk_watch_event/watch"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/command_event"
          },
          {
            "slug": "groovy-script/minecraft/events/critical_hit_event"
          },
          {
            "label": "Decorate Biome Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/decorate_biome_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/decorate_biome_event/decorate"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/difficulty_change_event"
          },
          {
            "slug": "groovy-script/minecraft/events/enchantment_level_set_event"
          },
          {
            "slug": "groovy-script/minecraft/events/ender_teleport_event"
          },
          {
            "label": "Entity Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/entity_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/entity_event/can_update"
              },
              {
                "slug": "groovy-script/minecraft/events/entity_event/entering_chunk"
              },
              {
                "slug": "groovy-script/minecraft/events/entity_event/entity_constructing"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/entity_item_pickup_event"
          },
          {
            "slug": "groovy-script/minecraft/events/entity_join_world_event"
          },
          {
            "slug": "groovy-script/minecraft/events/entity_mob_griefing_event"
          },
          {
            "slug": "groovy-script/minecraft/events/entity_mount_event"
          },
          {
            "slug": "groovy-script/minecraft/events/entity_struck_by_lightning_event"
          },
          {
            "slug": "groovy-script/minecraft/events/entity_travel_to_dimension_event"
          },
          {
            "label": "Explosion Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/explosion_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/explosion_event/detonate"
              },
              {
                "slug": "groovy-script/minecraft/events/explosion_event/start"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/fill_bucket_event"
          },
          {
            "slug": "groovy-script/minecraft/events/furnace_fuel_burn_time_event"
          },
          {
            "slug": "groovy-script/minecraft/events/game_rule_change_event"
          },
          {
            "slug": "groovy-script/minecraft/events/get_collision_boxes_event"
          },
          {
            "slug": "groovy-script/minecraft/events/init_map_gen_event"
          },
          {
            "slug": "groovy-script/minecraft/events/init_noise_gens_event"
          },
          {
            "slug": "groovy-script/minecraft/events/item_event"
          },
          {
            "slug": "groovy-script/minecraft/events/item_expire_event"
          },
          {
            "slug": "groovy-script/minecraft/events/item_fished_event"
          },
          {
            "slug": "groovy-script/minecraft/events/item_tooltip_event"
          },
          {
            "slug": "groovy-script/minecraft/events/item_toss_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_attack_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_damage_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_death_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_destroy_block_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_drops_event"
          },
          {
            "label": "Living Entity Use Item Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/living_entity_use_item_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/living_entity_use_item_event/finish"
              },
              {
                "slug": "groovy-script/minecraft/events/living_entity_use_item_event/start"
              },
              {
                "slug": "groovy-script/minecraft/events/living_entity_use_item_event/stop"
              },
              {
                "slug": "groovy-script/minecraft/events/living_entity_use_item_event/tick"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/living_equipment_change_event"
          },
          {
            "label": "Living Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/living_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/living_event/living_jump_event"
              },
              {
                "slug": "groovy-script/minecraft/events/living_event/living_update_event"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/living_experience_drop_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_fall_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_heal_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_hurt_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_knock_back_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_pack_size_event"
          },
          {
            "slug": "groovy-script/minecraft/events/living_set_attack_target_event"
          },
          {
            "label": "Living Spawn Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/living_spawn_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/living_spawn_event/allow_despawn"
              },
              {
                "slug": "groovy-script/minecraft/events/living_spawn_event/check_spawn"
              },
              {
                "slug": "groovy-script/minecraft/events/living_spawn_event/special_spawn"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/loot_table_load_event"
          },
          {
            "slug": "groovy-script/minecraft/events/looting_level_event"
          },
          {
            "slug": "groovy-script/minecraft/events/merchant_trade_offers_event"
          },
          {
            "slug": "groovy-script/minecraft/events/minecart_collision_event"
          },
          {
            "slug": "groovy-script/minecraft/events/minecart_event"
          },
          {
            "slug": "groovy-script/minecraft/events/minecart_interact_event"
          },
          {
            "slug": "groovy-script/minecraft/events/minecart_update_event"
          },
          {
            "label": "Note Block Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/note_block_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/note_block_event/change"
              },
              {
                "slug": "groovy-script/minecraft/events/note_block_event/play"
              }
            ]
          },
          {
            "label": "Ore Gen Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/ore_gen_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/ore_gen_event/generate_minable"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/play_sound_at_entity_event"
          },
          {
            "slug": "groovy-script/minecraft/events/player_brewed_potion_event"
          },
          {
            "label": "Player Container Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/player_container_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/player_container_event/close"
              },
              {
                "slug": "groovy-script/minecraft/events/player_container_event/open"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/player_destroy_item_event"
          },
          {
            "slug": "groovy-script/minecraft/events/player_drops_event"
          },
          {
            "label": "Player Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/player_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/break_speed"
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/clone"
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/harvest_check"
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/load_from_file"
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/name_format"
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/save_to_file"
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/start_tracking"
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/stop_tracking"
              },
              {
                "slug": "groovy-script/minecraft/events/player_event/visibility"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/player_flyable_fall_event"
          },
          {
            "label": "Player Interact Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/player_interact_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/player_interact_event/entity_interact"
              },
              {
                "slug": "groovy-script/minecraft/events/player_interact_event/entity_interact_specific"
              },
              {
                "slug": "groovy-script/minecraft/events/player_interact_event/left_click_block"
              },
              {
                "slug": "groovy-script/minecraft/events/player_interact_event/left_click_empty"
              },
              {
                "slug": "groovy-script/minecraft/events/player_interact_event/right_click_block"
              },
              {
                "slug": "groovy-script/minecraft/events/player_interact_event/right_click_empty"
              },
              {
                "slug": "groovy-script/minecraft/events/player_interact_event/right_click_item"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/player_pickup_xp_event"
          },
          {
            "slug": "groovy-script/minecraft/events/player_set_spawn_event"
          },
          {
            "slug": "groovy-script/minecraft/events/player_sleep_in_bed_event"
          },
          {
            "slug": "groovy-script/minecraft/events/player_wake_up_event"
          },
          {
            "label": "Populate Chunk Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/populate_chunk_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/populate_chunk_event/populate"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/potion_brew_event"
          },
          {
            "slug": "groovy-script/minecraft/events/potion_color_calculation_event"
          },
          {
            "label": "Potion Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/potion_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/potion_event/potion_added_event"
              },
              {
                "slug": "groovy-script/minecraft/events/potion_event/potion_applicable_event"
              },
              {
                "slug": "groovy-script/minecraft/events/potion_event/potion_expiry_event"
              },
              {
                "slug": "groovy-script/minecraft/events/potion_event/potion_remove_event"
              }
            ]
          },
          {
            "label": "Projectile Impact Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/projectile_impact_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/projectile_impact_event/arrow"
              },
              {
                "slug": "groovy-script/minecraft/events/projectile_impact_event/fireball"
              },
              {
                "slug": "groovy-script/minecraft/events/projectile_impact_event/throwable"
              }
            ]
          },
          {
            "label": "Registry Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/registry_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/registry_event/missing_mappings"
              },
              {
                "slug": "groovy-script/minecraft/events/registry_event/new_registry"
              },
              {
                "slug": "groovy-script/minecraft/events/registry_event/register"
              }
            ]
          },
          {
            "slug": "groovy-script/minecraft/events/sapling_grow_tree_event"
          },
          {
            "slug": "groovy-script/minecraft/events/server_chat_event"
          },
          {
            "slug": "groovy-script/minecraft/events/sleeping_location_check_event"
          },
          {
            "slug": "groovy-script/minecraft/events/sleeping_time_check_event"
          },
          {
            "slug": "groovy-script/minecraft/events/throwable_impact_event"
          },
          {
            "slug": "groovy-script/minecraft/events/use_hoe_event"
          },
          {
            "slug": "groovy-script/minecraft/events/village_siege_event"
          },
          {
            "label": "World Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/world_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/world_event/create_spawn_position"
              },
              {
                "slug": "groovy-script/minecraft/events/world_event/load"
              },
              {
                "slug": "groovy-script/minecraft/events/world_event/potential_spawns"
              },
              {
                "slug": "groovy-script/minecraft/events/world_event/save"
              },
              {
                "slug": "groovy-script/minecraft/events/world_event/unload"
              }
            ]
          },
          {
            "label": "World Type Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/world_type_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/world_type_event/biome_size"
              },
              {
                "slug": "groovy-script/minecraft/events/world_type_event/init_biome_gens"
              }
            ]
          },
          {
            "label": "Zombie Event",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/minecraft/events/zombie_event",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/minecraft/events/zombie_event/summon_aid_event"
              }
            ]
          }
        ]
      },
      {
        "label": "Vanilla Minecraft Registries",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/minecraft/helpers",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/minecraft/helpers/content"
          },
          {
            "slug": "groovy-script/minecraft/helpers/command"
          },
          {
            "slug": "groovy-script/minecraft/helpers/crafting"
          },
          {
            "slug": "groovy-script/minecraft/helpers/furnace"
          },
          {
            "slug": "groovy-script/minecraft/helpers/game_rule"
          },
          {
            "slug": "groovy-script/minecraft/helpers/ore_dict"
          },
          {
            "slug": "groovy-script/minecraft/helpers/player"
          },
          {
            "slug": "groovy-script/minecraft/helpers/rarity"
          }
        ]
      },
      {
        "label": "In-World Crafting",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/minecraft/in_world_crafting",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/minecraft/in_world_crafting/burning"
          },
          {
            "slug": "groovy-script/minecraft/in_world_crafting/explosion"
          },
          {
            "slug": "groovy-script/minecraft/in_world_crafting/fluid_to_block"
          },
          {
            "slug": "groovy-script/minecraft/in_world_crafting/fluid_to_fluid"
          },
          {
            "slug": "groovy-script/minecraft/in_world_crafting/fluid_to_item"
          },
          {
            "slug": "groovy-script/minecraft/in_world_crafting/piston_push"
          }
        ]
      },
      {
        "slug": "groovy-script/minecraft/loot"
      },
      {
        "slug": "groovy-script/minecraft/tooltip"
      }
    ]
  },
  {
    "label": "Mods",
    "collapsed": true,
    "items": [
      {
        "slug": "groovy-script/mods",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "label": "Abyssal Tweaker",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/abyssaltweaker",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/abyssaltweaker/crystallization"
          },
          {
            "slug": "groovy-script/mods/abyssaltweaker/fuel"
          },
          {
            "slug": "groovy-script/mods/abyssaltweaker/materialization"
          },
          {
            "slug": "groovy-script/mods/abyssaltweaker/ritual"
          },
          {
            "slug": "groovy-script/mods/abyssaltweaker/transmutation"
          }
        ]
      },
      {
        "label": "AcademyCraft",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/academy",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/academy/imag_fusor"
          },
          {
            "slug": "groovy-script/mods/academy/metal_former"
          }
        ]
      },
      {
        "label": "Actually Additions",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/actuallyadditions",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/atomic_reconstructor"
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/ball_of_fur"
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/compost"
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/crusher"
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/empowerer"
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/nether_mining_lens"
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/oil_gen"
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/stone_mining_lens"
          },
          {
            "slug": "groovy-script/mods/actuallyadditions/treasure_chest"
          }
        ]
      },
      {
        "label": "Advanced Mortars",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/advancedmortars",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/advancedmortars/mortar"
          }
        ]
      },
      {
        "label": "Advanced Rocketry",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/advancedrocketry",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/centrifuge"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/chemical_reactor"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/crystallizer"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/cutting_machine"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/electric_arc_furnace"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/electrolyser"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/lathe"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/precision_assembler"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/precision_laser_etcher"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/rolling_machine"
          },
          {
            "slug": "groovy-script/mods/advancedrocketry/small_plate_presser"
          }
        ]
      },
      {
        "label": "Aether Legacy",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/aether_legacy",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/aether_legacy/accessory"
          },
          {
            "slug": "groovy-script/mods/aether_legacy/enchanter"
          },
          {
            "slug": "groovy-script/mods/aether_legacy/enchanter_fuel"
          },
          {
            "slug": "groovy-script/mods/aether_legacy/freezer"
          },
          {
            "slug": "groovy-script/mods/aether_legacy/freezer_fuel"
          }
        ]
      },
      {
        "label": "Aetherworks",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/aetherworks",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/aetherworks/anvil"
          },
          {
            "slug": "groovy-script/mods/aetherworks/metal_former"
          }
        ]
      },
      {
        "label": "Alchemistry",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/alchemistry",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/alchemistry/atomizer"
          },
          {
            "slug": "groovy-script/mods/alchemistry/combiner"
          },
          {
            "slug": "groovy-script/mods/alchemistry/dissolver"
          },
          {
            "slug": "groovy-script/mods/alchemistry/electrolyzer"
          },
          {
            "slug": "groovy-script/mods/alchemistry/evaporator"
          },
          {
            "slug": "groovy-script/mods/alchemistry/liquifier"
          }
        ]
      },
      {
        "label": "Applied Energistics 2",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/appliedenergistics2",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/appliedenergistics2/attunement"
          },
          {
            "slug": "groovy-script/mods/appliedenergistics2/cannon_ammo"
          },
          {
            "slug": "groovy-script/mods/appliedenergistics2/grinder"
          },
          {
            "slug": "groovy-script/mods/appliedenergistics2/inscriber"
          },
          {
            "slug": "groovy-script/mods/appliedenergistics2/spatial"
          }
        ]
      },
      {
        "label": "Arcane Archives",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/arcanearchives",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/arcanearchives/gem_cutting_table"
          }
        ]
      },
      {
        "label": "Arcane World",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/arcaneworld",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/arcaneworld/ritual"
          }
        ]
      },
      {
        "label": "Armor Plus",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/armorplus",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/armorplus/champion_bench"
          },
          {
            "slug": "groovy-script/mods/armorplus/high_tech_bench"
          },
          {
            "slug": "groovy-script/mods/armorplus/lava_infuser"
          },
          {
            "slug": "groovy-script/mods/armorplus/ultimate_bench"
          },
          {
            "slug": "groovy-script/mods/armorplus/work_bench"
          }
        ]
      },
      {
        "label": "Astral Sorcery",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/astralsorcery",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/astralsorcery/aevitas_perk_registry"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/chalice_interaction"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/constellation"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/fountain"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/grindstone"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/infusion_altar"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/light_transmutation"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/lightwell"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/mineralis_ritual_registry"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/perk_tree"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/perk_tree_config"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/research"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/starlight_altar"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/trash_perk_registry"
          },
          {
            "slug": "groovy-script/mods/astralsorcery/treasure_shrine_registry"
          }
        ]
      },
      {
        "label": "Atum 2",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/atum",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/atum/kiln"
          },
          {
            "slug": "groovy-script/mods/atum/quern"
          },
          {
            "slug": "groovy-script/mods/atum/spinning_wheel"
          }
        ]
      },
      {
        "label": "Avaritia",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/avaritia",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/avaritia/compressor"
          },
          {
            "slug": "groovy-script/mods/avaritia/extreme_crafting"
          }
        ]
      },
      {
        "label": "Better With Addons",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/betterwithaddons",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/drying_box"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/fire_net"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/infuser"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/lure_tree"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/packing"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/rotting"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/sand_net"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/soaking_box"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/spindle"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/tatara"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/transmutation"
          },
          {
            "slug": "groovy-script/mods/betterwithaddons/water_net"
          }
        ]
      },
      {
        "label": "Better With Mods",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/betterwithmods",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/betterwithmods/anvil_crafting"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/cauldron"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/crucible"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/heat"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/hopper"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/hopper_filters"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/kiln"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/mill_stone"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/saw"
          },
          {
            "slug": "groovy-script/mods/betterwithmods/turntable"
          }
        ]
      },
      {
        "label": "Bewitchment",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/bewitchment",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/bewitchment/altar_upgrade"
          },
          {
            "slug": "groovy-script/mods/bewitchment/athame_loot"
          },
          {
            "slug": "groovy-script/mods/bewitchment/brew"
          },
          {
            "slug": "groovy-script/mods/bewitchment/cauldron"
          },
          {
            "slug": "groovy-script/mods/bewitchment/curse"
          },
          {
            "slug": "groovy-script/mods/bewitchment/distillery"
          },
          {
            "slug": "groovy-script/mods/bewitchment/fortune"
          },
          {
            "slug": "groovy-script/mods/bewitchment/frostfire"
          },
          {
            "slug": "groovy-script/mods/bewitchment/incense"
          },
          {
            "slug": "groovy-script/mods/bewitchment/oven"
          },
          {
            "slug": "groovy-script/mods/bewitchment/pet"
          },
          {
            "slug": "groovy-script/mods/bewitchment/ritual"
          },
          {
            "slug": "groovy-script/mods/bewitchment/sigil"
          },
          {
            "slug": "groovy-script/mods/bewitchment/spinning_wheel"
          }
        ]
      },
      {
        "label": "Blood Arsenal",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/bloodarsenal",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/bloodarsenal/sanguine_infusion"
          }
        ]
      },
      {
        "label": "Blood Magic: Alchemical Wizardry",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/bloodmagic",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/bloodmagic/alchemy_array"
          },
          {
            "slug": "groovy-script/mods/bloodmagic/alchemy_table"
          },
          {
            "slug": "groovy-script/mods/bloodmagic/blood_altar"
          },
          {
            "slug": "groovy-script/mods/bloodmagic/meteor"
          },
          {
            "slug": "groovy-script/mods/bloodmagic/sacrificial"
          },
          {
            "slug": "groovy-script/mods/bloodmagic/tartaric_forge"
          },
          {
            "slug": "groovy-script/mods/bloodmagic/tranquility"
          }
        ]
      },
      {
        "label": "Botania",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/botania",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/botania/apothecary"
          },
          {
            "slug": "groovy-script/mods/botania/brew"
          },
          {
            "slug": "groovy-script/mods/botania/brew_recipe"
          },
          {
            "slug": "groovy-script/mods/botania/category"
          },
          {
            "slug": "groovy-script/mods/botania/elven_trade"
          },
          {
            "slug": "groovy-script/mods/botania/entry"
          },
          {
            "slug": "groovy-script/mods/botania/knowledge"
          },
          {
            "slug": "groovy-script/mods/botania/magnet"
          },
          {
            "slug": "groovy-script/mods/botania/mana_infusion"
          },
          {
            "slug": "groovy-script/mods/botania/orechid"
          },
          {
            "slug": "groovy-script/mods/botania/orechid_ignem"
          },
          {
            "slug": "groovy-script/mods/botania/page"
          },
          {
            "slug": "groovy-script/mods/botania/pure_daisy"
          },
          {
            "slug": "groovy-script/mods/botania/rune_altar"
          }
        ]
      },
      {
        "label": "Botania Tweaks",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/botania_tweaks",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/botania_tweaks/agglomeration_plate"
          }
        ]
      },
      {
        "label": "Botanic Additions",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/botanicadds",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/botanicadds/gaia_plate"
          }
        ]
      },
      {
        "label": "Calculator",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/calculator",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/calculator/algorithm_separator"
          },
          {
            "slug": "groovy-script/mods/calculator/analysing_chamber"
          },
          {
            "slug": "groovy-script/mods/calculator/atomic_calculator"
          },
          {
            "slug": "groovy-script/mods/calculator/basic_calculator"
          },
          {
            "slug": "groovy-script/mods/calculator/conductor_mast"
          },
          {
            "slug": "groovy-script/mods/calculator/extraction_chamber"
          },
          {
            "slug": "groovy-script/mods/calculator/fabrication_chamber"
          },
          {
            "slug": "groovy-script/mods/calculator/flawless_calculator"
          },
          {
            "slug": "groovy-script/mods/calculator/glowstone_extractor"
          },
          {
            "slug": "groovy-script/mods/calculator/health_processor"
          },
          {
            "slug": "groovy-script/mods/calculator/precision_chamber"
          },
          {
            "slug": "groovy-script/mods/calculator/processing_chamber"
          },
          {
            "slug": "groovy-script/mods/calculator/reassembly_chamber"
          },
          {
            "slug": "groovy-script/mods/calculator/redstone_extractor"
          },
          {
            "slug": "groovy-script/mods/calculator/restoration_chamber"
          },
          {
            "slug": "groovy-script/mods/calculator/scientific_calculator"
          },
          {
            "slug": "groovy-script/mods/calculator/starch_extractor"
          },
          {
            "slug": "groovy-script/mods/calculator/stone_separator"
          }
        ]
      },
      {
        "label": "Chisel",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/chisel",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/chisel/carving"
          }
        ]
      },
      {
        "label": "Compact Machines 3",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/compactmachines3",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/compactmachines3/miniaturization"
          }
        ]
      },
      {
        "label": "Cyclic",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/cyclicmagic",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/cyclicmagic/dehydrator"
          },
          {
            "slug": "groovy-script/mods/cyclicmagic/hydrator"
          },
          {
            "slug": "groovy-script/mods/cyclicmagic/melter"
          },
          {
            "slug": "groovy-script/mods/cyclicmagic/packager"
          },
          {
            "slug": "groovy-script/mods/cyclicmagic/solidifier"
          }
        ]
      },
      {
        "label": "Draconic Evolution",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/draconicevolution",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/draconicevolution/energy_core"
          },
          {
            "slug": "groovy-script/mods/draconicevolution/fusion"
          }
        ]
      },
      {
        "label": "Embers Unofficial Extended Life",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/embers",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/embers/alchemy"
          },
          {
            "slug": "groovy-script/mods/embers/heat_coil"
          },
          {
            "slug": "groovy-script/mods/embers/melter"
          },
          {
            "slug": "groovy-script/mods/embers/mixer"
          },
          {
            "slug": "groovy-script/mods/embers/reaction_chamber"
          },
          {
            "slug": "groovy-script/mods/embers/stamper"
          }
        ]
      },
      {
        "label": "Ender IO",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/enderio",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/enderio/alloy_smelter"
          },
          {
            "slug": "groovy-script/mods/enderio/enchanter"
          },
          {
            "slug": "groovy-script/mods/enderio/fluid_coolant"
          },
          {
            "slug": "groovy-script/mods/enderio/fluid_fuel"
          },
          {
            "slug": "groovy-script/mods/enderio/sag_mill"
          },
          {
            "slug": "groovy-script/mods/enderio/sag_mill_grinding"
          },
          {
            "slug": "groovy-script/mods/enderio/slice_n_splice"
          },
          {
            "slug": "groovy-script/mods/enderio/soul_binder"
          },
          {
            "slug": "groovy-script/mods/enderio/tank"
          },
          {
            "slug": "groovy-script/mods/enderio/vat"
          }
        ]
      },
      {
        "label": "The Erebus",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/erebus",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/erebus/composter"
          },
          {
            "slug": "groovy-script/mods/erebus/offering_altar"
          },
          {
            "slug": "groovy-script/mods/erebus/smoothie"
          }
        ]
      },
      {
        "label": "EssentialCraft 4",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/essentialcraft",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/essentialcraft/demon_trade"
          },
          {
            "slug": "groovy-script/mods/essentialcraft/magician_table"
          },
          {
            "slug": "groovy-script/mods/essentialcraft/magmatic_smeltery"
          },
          {
            "slug": "groovy-script/mods/essentialcraft/mithriline_furnace"
          },
          {
            "slug": "groovy-script/mods/essentialcraft/radiating_chamber"
          },
          {
            "slug": "groovy-script/mods/essentialcraft/wind_rune"
          }
        ]
      },
      {
        "label": "EvilCraft",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/evilcraft",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/evilcraft/blood_infuser"
          },
          {
            "slug": "groovy-script/mods/evilcraft/environmental_accumulator"
          }
        ]
      },
      {
        "label": "Extended Crafting",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/extendedcrafting",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/extendedcrafting/combination_crafting"
          },
          {
            "slug": "groovy-script/mods/extendedcrafting/compression_crafting"
          },
          {
            "slug": "groovy-script/mods/extendedcrafting/ender_crafting"
          },
          {
            "slug": "groovy-script/mods/extendedcrafting/table_crafting"
          }
        ]
      },
      {
        "label": "Extra Botany",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/extrabotany",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/extrabotany/pedestal"
          }
        ]
      },
      {
        "label": "Extra Utilities 2",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/extrautils2",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/extrautils2/crusher"
          },
          {
            "slug": "groovy-script/mods/extrautils2/enchanter"
          },
          {
            "slug": "groovy-script/mods/extrautils2/furnace"
          },
          {
            "slug": "groovy-script/mods/extrautils2/generator"
          },
          {
            "slug": "groovy-script/mods/extrautils2/grid_power_passive_generator"
          },
          {
            "slug": "groovy-script/mods/extrautils2/resonator"
          }
        ]
      },
      {
        "label": "Factory Tech",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/factorytech",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/factorytech/agitator"
          },
          {
            "slug": "groovy-script/mods/factorytech/centrifuge"
          },
          {
            "slug": "groovy-script/mods/factorytech/circuit_scribe"
          },
          {
            "slug": "groovy-script/mods/factorytech/compressor"
          },
          {
            "slug": "groovy-script/mods/factorytech/crucible"
          },
          {
            "slug": "groovy-script/mods/factorytech/deep_drill"
          },
          {
            "slug": "groovy-script/mods/factorytech/disassembler"
          },
          {
            "slug": "groovy-script/mods/factorytech/electroplater"
          },
          {
            "slug": "groovy-script/mods/factorytech/grindstone"
          },
          {
            "slug": "groovy-script/mods/factorytech/high_tech_furnace"
          },
          {
            "slug": "groovy-script/mods/factorytech/magnet_centrifuge"
          },
          {
            "slug": "groovy-script/mods/factorytech/magnetizer"
          },
          {
            "slug": "groovy-script/mods/factorytech/metal_cutter"
          },
          {
            "slug": "groovy-script/mods/factorytech/ore_drill"
          },
          {
            "slug": "groovy-script/mods/factorytech/reclaimer"
          },
          {
            "slug": "groovy-script/mods/factorytech/refrigerator"
          },
          {
            "slug": "groovy-script/mods/factorytech/river_grate"
          },
          {
            "slug": "groovy-script/mods/factorytech/saw"
          },
          {
            "slug": "groovy-script/mods/factorytech/temperer"
          }
        ]
      },
      {
        "label": "Forestry",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/forestry",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          }
        ]
      },
      {
        "label": "Future MC",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/futuremc",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/futuremc/blast_furnace"
          },
          {
            "slug": "groovy-script/mods/futuremc/campfire"
          },
          {
            "slug": "groovy-script/mods/futuremc/composter"
          },
          {
            "slug": "groovy-script/mods/futuremc/smithing"
          },
          {
            "slug": "groovy-script/mods/futuremc/smoker"
          },
          {
            "slug": "groovy-script/mods/futuremc/stonecutter"
          }
        ]
      },
      {
        "label": "GregTech Community Edition Unofficial",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/gtceu",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/gtceu/heating_coils"
          },
          {
            "label": "Materials",
            "collapsed": true,
            "items": [
              {
                "slug": "groovy-script/mods/gtceu/material",
                "label": "Overview",
                "translations": {
                  "zh-CN": "概述"
                }
              },
              {
                "slug": "groovy-script/mods/gtceu/material/material"
              },
              {
                "slug": "groovy-script/mods/gtceu/material/material_creating"
              },
              {
                "slug": "groovy-script/mods/gtceu/material/material_modifying"
              }
            ]
          },
          {
            "slug": "groovy-script/mods/gtceu/multiblock"
          },
          {
            "slug": "groovy-script/mods/gtceu/recipes"
          }
        ]
      },
      {
        "label": "Harken Scythe: Resharpened",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/harkenscythe",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/harkenscythe/blood_altar"
          },
          {
            "slug": "groovy-script/mods/harkenscythe/soul_altar"
          }
        ]
      },
      {
        "label": "Horse Power",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/horsepower",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/horsepower/chopping_block"
          },
          {
            "slug": "groovy-script/mods/horsepower/grindstone"
          },
          {
            "slug": "groovy-script/mods/horsepower/manual_chopping_block"
          },
          {
            "slug": "groovy-script/mods/horsepower/manual_grindstone"
          },
          {
            "slug": "groovy-script/mods/horsepower/press"
          }
        ]
      },
      {
        "label": "Ice And Fire",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/iceandfire",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/iceandfire/fire_forge"
          },
          {
            "slug": "groovy-script/mods/iceandfire/ice_forge"
          },
          {
            "slug": "groovy-script/mods/iceandfire/lightning_forge"
          }
        ]
      },
      {
        "label": "Immersive Engineering",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/immersiveengineering",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/alloy_kiln"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/arc_furnace"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/blast_furnace"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/blast_furnace_fuel"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/blueprint_crafting"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/bottling_machine"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/coke_oven"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/crusher"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/excavator"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/fermenter"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/metal_press"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/mixer"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/refinery"
          },
          {
            "slug": "groovy-script/mods/immersiveengineering/squeezer"
          }
        ]
      },
      {
        "label": "Immersive Petroleum",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/immersivepetroleum",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/immersivepetroleum/distillation"
          },
          {
            "slug": "groovy-script/mods/immersivepetroleum/reservoir"
          }
        ]
      },
      {
        "label": "Immersive Technology",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/immersivetech",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/immersivetech/boiler"
          },
          {
            "slug": "groovy-script/mods/immersivetech/boiler_fuel"
          },
          {
            "slug": "groovy-script/mods/immersivetech/cooling_tower"
          },
          {
            "slug": "groovy-script/mods/immersivetech/distiller"
          },
          {
            "slug": "groovy-script/mods/immersivetech/electrolytic_crucible_battery"
          },
          {
            "slug": "groovy-script/mods/immersivetech/gas_turbine"
          },
          {
            "slug": "groovy-script/mods/immersivetech/heat_exchanger"
          },
          {
            "slug": "groovy-script/mods/immersivetech/high_pressure_steam_turbine"
          },
          {
            "slug": "groovy-script/mods/immersivetech/melting_crucible"
          },
          {
            "slug": "groovy-script/mods/immersivetech/radiator"
          },
          {
            "slug": "groovy-script/mods/immersivetech/solar_tower"
          },
          {
            "slug": "groovy-script/mods/immersivetech/steam_turbine"
          }
        ]
      },
      {
        "label": "Industrial Foregoing",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/industrialforegoing",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/bio_reactor"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/extractor"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/fluid_dictionary"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/laser_drill"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/ore_fermenter"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/ore_raw"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/ore_sieve"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/protein_reactor"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/sludge_refiner"
          },
          {
            "slug": "groovy-script/mods/industrialforegoing/straw"
          }
        ]
      },
      {
        "label": "Inspirations",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/inspirations",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/inspirations/anvil_smashing"
          },
          {
            "slug": "groovy-script/mods/inspirations/cauldron"
          }
        ]
      },
      {
        "label": "Integrated Dynamics",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/integrateddynamics",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/integrateddynamics/drying_basin"
          },
          {
            "slug": "groovy-script/mods/integrateddynamics/mechanical_drying_basin"
          },
          {
            "slug": "groovy-script/mods/integrateddynamics/mechanical_squeezer"
          },
          {
            "slug": "groovy-script/mods/integrateddynamics/squeezer"
          }
        ]
      },
      {
        "label": "Just Enough Items",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/jei",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/jei/catalyst"
          },
          {
            "slug": "groovy-script/mods/jei/category"
          },
          {
            "slug": "groovy-script/mods/jei/description"
          },
          {
            "slug": "groovy-script/mods/jei/ingredient"
          }
        ]
      },
      {
        "label": "Magneticraft",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/magneticraft",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/magneticraft/crushing_table"
          },
          {
            "slug": "groovy-script/mods/magneticraft/gasification_unit"
          },
          {
            "slug": "groovy-script/mods/magneticraft/grinder"
          },
          {
            "slug": "groovy-script/mods/magneticraft/hydraulic_press"
          },
          {
            "slug": "groovy-script/mods/magneticraft/oil_heater"
          },
          {
            "slug": "groovy-script/mods/magneticraft/refinery"
          },
          {
            "slug": "groovy-script/mods/magneticraft/sieve"
          },
          {
            "slug": "groovy-script/mods/magneticraft/sluice_box"
          },
          {
            "slug": "groovy-script/mods/magneticraft/thermopile"
          }
        ]
      },
      {
        "label": "Mekanism",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/mekanism",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/mekanism/chemical_infuser"
          },
          {
            "slug": "groovy-script/mods/mekanism/chemical_oxidizer"
          },
          {
            "slug": "groovy-script/mods/mekanism/combiner"
          },
          {
            "slug": "groovy-script/mods/mekanism/crusher"
          },
          {
            "slug": "groovy-script/mods/mekanism/crystallizer"
          },
          {
            "slug": "groovy-script/mods/mekanism/dissolution_chamber"
          },
          {
            "slug": "groovy-script/mods/mekanism/electrolytic_separator"
          },
          {
            "slug": "groovy-script/mods/mekanism/enrichment_chamber"
          },
          {
            "slug": "groovy-script/mods/mekanism/infusion"
          },
          {
            "slug": "groovy-script/mods/mekanism/injection_chamber"
          },
          {
            "slug": "groovy-script/mods/mekanism/metallurgic_infuser"
          },
          {
            "slug": "groovy-script/mods/mekanism/osmium_compressor"
          },
          {
            "slug": "groovy-script/mods/mekanism/pressurized_reaction_chamber"
          },
          {
            "slug": "groovy-script/mods/mekanism/purification_chamber"
          },
          {
            "slug": "groovy-script/mods/mekanism/sawmill"
          },
          {
            "slug": "groovy-script/mods/mekanism/smelting"
          },
          {
            "slug": "groovy-script/mods/mekanism/solar_neutron_activator"
          },
          {
            "slug": "groovy-script/mods/mekanism/thermal_evaporation_plant"
          },
          {
            "slug": "groovy-script/mods/mekanism/washer"
          }
        ]
      },
      {
        "label": "Modern Warfare Cubed",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/mwc",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/mwc/crafting_station"
          }
        ]
      },
      {
        "label": "Mystical Agriculture",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/mysticalagriculture",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/mysticalagriculture/reprocessor"
          }
        ]
      },
      {
        "label": "Nature's Aura",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/naturesaura",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/naturesaura/altar"
          },
          {
            "slug": "groovy-script/mods/naturesaura/offering"
          },
          {
            "slug": "groovy-script/mods/naturesaura/ritual"
          },
          {
            "slug": "groovy-script/mods/naturesaura/spawning"
          }
        ]
      },
      {
        "label": "Pedestal Crafting",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/pedestalcrafting",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/pedestalcrafting/pedestal_crafting"
          }
        ]
      },
      {
        "label": "PneumaticCraft: Repressurized",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/pneumaticcraft",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/amadron"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/assembly_controller"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/explosion"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/heat_frame_cooling"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/liquid_fuel"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/plastic_mixer"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/pressure_chamber"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/refinery"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/thermopneumatic_processing_plant"
          },
          {
            "slug": "groovy-script/mods/pneumaticcraft/xp_fluid"
          }
        ]
      },
      {
        "label": "Primal Tech",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/primal_tech",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/primal_tech/clay_kiln"
          },
          {
            "slug": "groovy-script/mods/primal_tech/stone_anvil"
          },
          {
            "slug": "groovy-script/mods/primal_tech/water_saw"
          },
          {
            "slug": "groovy-script/mods/primal_tech/wooden_basin"
          }
        ]
      },
      {
        "label": "Prodigy Tech",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/prodigytech",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/prodigytech/atomic_reshaper"
          },
          {
            "slug": "groovy-script/mods/prodigytech/explosion_furnace"
          },
          {
            "slug": "groovy-script/mods/prodigytech/explosion_furnace_additives"
          },
          {
            "slug": "groovy-script/mods/prodigytech/heat_sawmill"
          },
          {
            "slug": "groovy-script/mods/prodigytech/magnetic_reassembler"
          },
          {
            "slug": "groovy-script/mods/prodigytech/ore_refinery"
          },
          {
            "slug": "groovy-script/mods/prodigytech/primordialis_reactor"
          },
          {
            "slug": "groovy-script/mods/prodigytech/rotary_grinder"
          },
          {
            "slug": "groovy-script/mods/prodigytech/solderer"
          },
          {
            "slug": "groovy-script/mods/prodigytech/zorra_altar"
          }
        ]
      },
      {
        "label": "ProjectE",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/projecte",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/projecte/entity_randomizer"
          },
          {
            "slug": "groovy-script/mods/projecte/transmutation"
          }
        ]
      },
      {
        "label": "Pyrotech",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/pyrotech",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/pyrotech/anvil"
          },
          {
            "slug": "groovy-script/mods/pyrotech/barrel"
          },
          {
            "slug": "groovy-script/mods/pyrotech/brick_kiln"
          },
          {
            "slug": "groovy-script/mods/pyrotech/brick_oven"
          },
          {
            "slug": "groovy-script/mods/pyrotech/campfire"
          },
          {
            "slug": "groovy-script/mods/pyrotech/chopping_block"
          },
          {
            "slug": "groovy-script/mods/pyrotech/compacting_bin"
          },
          {
            "slug": "groovy-script/mods/pyrotech/compost_bin"
          },
          {
            "slug": "groovy-script/mods/pyrotech/crude_drying_rack"
          },
          {
            "slug": "groovy-script/mods/pyrotech/drying_rack"
          },
          {
            "slug": "groovy-script/mods/pyrotech/pit_kiln"
          },
          {
            "slug": "groovy-script/mods/pyrotech/soaking_pot"
          },
          {
            "slug": "groovy-script/mods/pyrotech/stone_kiln"
          },
          {
            "slug": "groovy-script/mods/pyrotech/stone_oven"
          },
          {
            "slug": "groovy-script/mods/pyrotech/tanning_rack"
          }
        ]
      },
      {
        "label": "Additional Enchanted Miner",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/quarryplus",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/quarryplus/workbench_plus"
          }
        ]
      },
      {
        "label": "Random Things",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/randomthings",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/randomthings/anvil"
          },
          {
            "slug": "groovy-script/mods/randomthings/imbuing"
          }
        ]
      },
      {
        "label": "Roots 3",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/roots",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/roots/animal_harvest"
          },
          {
            "slug": "groovy-script/mods/roots/animal_harvest_fish"
          },
          {
            "slug": "groovy-script/mods/roots/bark_carving"
          },
          {
            "slug": "groovy-script/mods/roots/chrysopoeia"
          },
          {
            "slug": "groovy-script/mods/roots/fey_crafter"
          },
          {
            "slug": "groovy-script/mods/roots/flower_generation"
          },
          {
            "slug": "groovy-script/mods/roots/life_essence"
          },
          {
            "slug": "groovy-script/mods/roots/modifiers"
          },
          {
            "slug": "groovy-script/mods/roots/mortar"
          },
          {
            "slug": "groovy-script/mods/roots/moss"
          },
          {
            "slug": "groovy-script/mods/roots/pacifist"
          },
          {
            "slug": "groovy-script/mods/roots/predicates"
          },
          {
            "slug": "groovy-script/mods/roots/pyre"
          },
          {
            "slug": "groovy-script/mods/roots/rituals"
          },
          {
            "slug": "groovy-script/mods/roots/runic_shear_block"
          },
          {
            "slug": "groovy-script/mods/roots/runic_shear_entity"
          },
          {
            "slug": "groovy-script/mods/roots/spells"
          },
          {
            "slug": "groovy-script/mods/roots/summon_creature"
          },
          {
            "slug": "groovy-script/mods/roots/transmutation"
          }
        ]
      },
      {
        "label": "Rustic",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/rustic",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/rustic/alchemy"
          },
          {
            "slug": "groovy-script/mods/rustic/brewing_barrel"
          },
          {
            "slug": "groovy-script/mods/rustic/crushing_tub"
          },
          {
            "slug": "groovy-script/mods/rustic/evaporating_basin"
          }
        ]
      },
      {
        "label": "Selection GUI Crafting",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/selectionguicrafting",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/selectionguicrafting/category"
          },
          {
            "slug": "groovy-script/mods/selectionguicrafting/recipe"
          }
        ]
      },
      {
        "label": "Silent's Gems",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/silentgems",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/silentgems/chaos_altar"
          }
        ]
      },
      {
        "label": "Soot",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/soot",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/soot/alchemical_mixer"
          },
          {
            "slug": "groovy-script/mods/soot/still"
          },
          {
            "slug": "groovy-script/mods/soot/still_catalyst"
          }
        ]
      },
      {
        "label": "Tinkers' Construct",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/tconstruct",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/tconstruct/alloying"
          },
          {
            "slug": "groovy-script/mods/tconstruct/casting_basin"
          },
          {
            "slug": "groovy-script/mods/tconstruct/casting_table"
          },
          {
            "slug": "groovy-script/mods/tconstruct/drying"
          },
          {
            "slug": "groovy-script/mods/tconstruct/entity_melting"
          },
          {
            "slug": "groovy-script/mods/tconstruct/melting"
          },
          {
            "slug": "groovy-script/mods/tconstruct/smeltery_fuel"
          }
        ]
      },
      {
        "label": "Tech Reborn",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/techreborn",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/techreborn/alloy_smelter"
          },
          {
            "slug": "groovy-script/mods/techreborn/assembling_machine"
          },
          {
            "slug": "groovy-script/mods/techreborn/blast_furnace"
          },
          {
            "slug": "groovy-script/mods/techreborn/centrifuge"
          },
          {
            "slug": "groovy-script/mods/techreborn/chemical_reactor"
          },
          {
            "slug": "groovy-script/mods/techreborn/compressor"
          },
          {
            "slug": "groovy-script/mods/techreborn/diesel_generator"
          },
          {
            "slug": "groovy-script/mods/techreborn/distillation_tower"
          },
          {
            "slug": "groovy-script/mods/techreborn/extractor"
          },
          {
            "slug": "groovy-script/mods/techreborn/fluid_replicator"
          },
          {
            "slug": "groovy-script/mods/techreborn/fusion_reactor"
          },
          {
            "slug": "groovy-script/mods/techreborn/gas_turbine"
          },
          {
            "slug": "groovy-script/mods/techreborn/grinder"
          },
          {
            "slug": "groovy-script/mods/techreborn/implosion_compressor"
          },
          {
            "slug": "groovy-script/mods/techreborn/industrial_electrolyzer"
          },
          {
            "slug": "groovy-script/mods/techreborn/industrial_grinder"
          },
          {
            "slug": "groovy-script/mods/techreborn/industrial_sawmill"
          },
          {
            "slug": "groovy-script/mods/techreborn/plasma_generator"
          },
          {
            "slug": "groovy-script/mods/techreborn/plate_bending_machine"
          },
          {
            "slug": "groovy-script/mods/techreborn/rolling_machine"
          },
          {
            "slug": "groovy-script/mods/techreborn/scrapbox"
          },
          {
            "slug": "groovy-script/mods/techreborn/semi_fluid_generator"
          },
          {
            "slug": "groovy-script/mods/techreborn/solid_canning_machine"
          },
          {
            "slug": "groovy-script/mods/techreborn/thermal_generator"
          },
          {
            "slug": "groovy-script/mods/techreborn/vacuum_freezer"
          },
          {
            "slug": "groovy-script/mods/techreborn/wire_mill"
          }
        ]
      },
      {
        "label": "Thaumcraft",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/thaumcraft",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/thaumcraft/arcane_workbench"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/aspect"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/aspect_helper"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/crucible"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/dust_trigger"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/infusion_crafting"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/loot_bag"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/research"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/smelting_bonus"
          },
          {
            "slug": "groovy-script/mods/thaumcraft/warp"
          }
        ]
      },
      {
        "label": "The Aurorian",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/theaurorian",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/theaurorian/moonlight_forge"
          },
          {
            "slug": "groovy-script/mods/theaurorian/scrapper"
          }
        ]
      },
      {
        "label": "The Betweenlands",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/thebetweenlands",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/animator"
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/compost"
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/crab_pot_filter_bubbler"
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/crab_pot_filter_silt"
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/druid_altar"
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/pestle_and_mortar"
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/purifier"
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/smoking_rack"
          },
          {
            "slug": "groovy-script/mods/thebetweenlands/steeping_pot"
          }
        ]
      },
      {
        "label": "Thermal Expansion",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/thermalexpansion",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/brewer"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/centrifuge"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/centrifuge_mobs"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/charger"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/compactor"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/compression"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/coolant"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/crucible"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/diffuser"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/enchanter"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/enervation"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/extruder"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/factorizer"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/fisher"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/fisher_bait"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/furnace"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/furnace_pyrolysis"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/insolator"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/lapidary"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/magmatic"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/numismatic"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/precipitator"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/pulverizer"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/reactant"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/refinery"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/refinery_potion"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/sawmill"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/smelter"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/steam"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/tapper"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/tapper_fertilizer"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/tapper_tree"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/transposer_extract"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/transposer_fill"
          },
          {
            "slug": "groovy-script/mods/thermalexpansion/xp_collector"
          }
        ]
      },
      {
        "label": "LazyAE2",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/threng",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/threng/aggregator"
          },
          {
            "slug": "groovy-script/mods/threng/centrifuge"
          },
          {
            "slug": "groovy-script/mods/threng/energizer"
          },
          {
            "slug": "groovy-script/mods/threng/etcher"
          }
        ]
      },
      {
        "label": "Woot",
        "collapsed": true,
        "items": [
          {
            "slug": "groovy-script/mods/woot",
            "label": "Overview",
            "translations": {
              "zh-CN": "概述"
            }
          },
          {
            "slug": "groovy-script/mods/woot/drops"
          },
          {
            "slug": "groovy-script/mods/woot/mob_config"
          },
          {
            "slug": "groovy-script/mods/woot/policy"
          },
          {
            "slug": "groovy-script/mods/woot/spawning"
          },
          {
            "slug": "groovy-script/mods/woot/stygian_iron_anvil"
          }
        ]
      }
    ]
  }
];

const modDocs = [
  { label: 'GroovyScript', collapsed: true, items: groovyScript },
  {
    "label": "ModularUI",
    "collapsed": true,
    "items": [
      {
        "slug": "wiki/modularui/introduction",
        "label": "Introduction",
        "translations": {
          "zh-CN": "引言"
        }
      },
      {
        "slug": "wiki/modularui/getting-started",
        "label": "Getting Started",
        "translations": {
          "zh-CN": "第一步"
        }
      },
      {
        "slug": "wiki/modularui/framework",
        "label": "Framework",
        "translations": {
          "zh-CN": "框架"
        }
      },
      {
        "slug": "wiki/modularui/client-gui-tutorial",
        "label": "Client GUI Tutorial",
        "translations": {
          "zh-CN": "客户端 GUI 教程"
        }
      },
      {
        "slug": "wiki/modularui/synced-gui-tutorial",
        "label": "Synced GUI Tutorial",
        "translations": {
          "zh-CN": "同步 GUI 教程"
        }
      },
      {
        "slug": "wiki/modularui/sizing-and-positioning",
        "label": "Sizing and Positioning",
        "translations": {
          "zh-CN": "大小与位置"
        }
      },
      {
        "slug": "wiki/modularui/advanced-features",
        "label": "Advanced GUI Features"
      },
      {
        "slug": "wiki/modularui/themes",
        "label": "Themes",
        "translations": {
          "zh-CN": "主题"
        }
      },
      {
        "label": "Json",
        "collapsed": true,
        "items": [
          {
            "slug": "wiki/modularui/json/alignment",
            "label": "Alignment",
            "translations": {
              "zh-CN": "对齐"
            }
          },
          {
            "slug": "wiki/modularui/json/color",
            "label": "Color",
            "translations": {
              "zh-CN": "颜色"
            }
          },
          {
            "slug": "wiki/modularui/json/drawable",
            "label": "Drawable"
          },
          {
            "slug": "wiki/modularui/json/theme",
            "label": "Theme",
            "translations": {
              "zh-CN": "主题"
            }
          },
          {
            "slug": "wiki/modularui/json/theme_ref",
            "label": "Widget Theme Reference"
          }
        ]
      }
    ]
  }
];

wiki.push({ label: 'Mod Specific Documentation', collapsed: false, items: modDocs });

export const renderbook = [
  {
    "slug": "renderbook",
    "label": "Overview",
    "translations": {
      "zh-CN": "概述"
    }
  },
  {
    "label": "Alpha blend",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/alpha_blend",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/alpha_blend/alpha_test"
      },
      {
        "slug": "renderbook/alpha_blend/blend"
      }
    ]
  },
  {
    "label": "Byte buffer",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/bytebuffer",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/bytebuffer/nio_bytebuffer"
      }
    ]
  },
  {
    "label": "Common",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/common",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/common/fixed_func_3d_shapes"
      }
    ]
  },
  {
    "label": "GL basics",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/gl_basics",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/gl_basics/command_data_flow"
      },
      {
        "slug": "renderbook/gl_basics/order"
      },
      {
        "slug": "renderbook/gl_basics/synchronization"
      }
    ]
  },
  {
    "label": "Hazard",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/hazard",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/hazard/raw_war"
      }
    ]
  },
  {
    "label": "Prog pipe",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/prog_pipe",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/prog_pipe/buffer_objects"
      },
      {
        "slug": "renderbook/prog_pipe/draw_vertices"
      },
      {
        "slug": "renderbook/prog_pipe/shaders"
      },
      {
        "slug": "renderbook/prog_pipe/typical_shader_setup"
      },
      {
        "slug": "renderbook/prog_pipe/vao_n_vertex_format"
      }
    ]
  },
  {
    "label": "Rotation",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/rotation",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/rotation/rotation_n_quaternion"
      }
    ]
  },
  {
    "label": "State",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/state",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/state/concerns"
      },
      {
        "slug": "renderbook/state/fontrenderer_basic_gl_calls"
      },
      {
        "slug": "renderbook/state/gl_states"
      },
      {
        "slug": "renderbook/state/shapes_n_states"
      }
    ]
  },
  {
    "label": "Stencil",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/stencil",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/stencil/stencil"
      }
    ]
  },
  {
    "label": "Unit test",
    "collapsed": true,
    "items": [
      {
        "slug": "renderbook/unit_test",
        "label": "Overview",
        "translations": {
          "zh-CN": "概述"
        }
      },
      {
        "slug": "renderbook/unit_test/junit_gl_extension"
      }
    ]
  }
];

export const sidebar = [
  { label: 'Wiki', translations: { 'zh-CN': '通用' }, items: wiki },
  { label: 'RenderBook', collapsed: true, items: renderbook },
  { slug: 'curse-maven', label: 'CurseMaven' },
];
