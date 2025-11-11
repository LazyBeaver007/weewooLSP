local config = {}

-- Custom LSP server definition
local weewoo_lsp = {
  default_config = {
    cmd = {'node', 'path to server.js'}, -- Update this path!
    filetypes = {'weewoo'},
    root_dir = function(fname)
      return require('lspconfig.util').root_pattern('.git', '*.weewoo')(fname) or
             require('lspconfig.util').path.dirname(fname)
    end,
    single_file_support = true,
    settings = {}
  },
  docs = {
    description = [[WeeWoo Language Server]],
    default_config = {
      root_dir = [[root_pattern(".git", "*.weewoo")]]
    },
  }
}

-- Register the custom server
require('lspconfig.configs').weewoo_lsp = weewoo_lsp

function config.setup_weewoo()
  require('lspconfig').weewoo_lsp.setup({
    on_attach = function(client, bufnr)
      -- Enable completion triggered by <c-x><c-o>
      vim.api.nvim_buf_set_option(bufnr, 'omnifunc', 'v:lua.vim.lsp.omnifunc')

      -- Mappings
      local bufopts = { noremap = true, silent = true, buffer = bufnr }
      
      -- Show documentation on hover
      vim.keymap.set('n', 'K', vim.lsp.buf.hover, bufopts)
      
      -- Go to definition
      vim.keymap.set('n', 'gd', vim.lsp.buf.definition, bufopts)
      
      -- Show references
      vim.keymap.set('n', 'gr', vim.lsp.buf.references, bufopts)
      
      -- Code actions
      vim.keymap.set('n', '<space>ca', vim.lsp.buf.code_action, bufopts)
      
      -- Rename
      vim.keymap.set('n', '<space>rn', vim.lsp.buf.rename, bufopts)
      
      -- Format (if implemented)
      vim.keymap.set('n', '<space>f', function()
        vim.lsp.buf.format({ async = true })
      end, bufopts)

      print("WeeWoo LSP attached!")
    end,
    
    capabilities = require('cmp_nvim_lsp').default_capabilities()
  })
end

-- Filetype detection
vim.api.nvim_create_autocmd({'BufRead', 'BufNewFile'}, {
  pattern = '*.weewoo',
  callback = function()
    vim.bo.filetype = 'weewoo'
  end
})

return config